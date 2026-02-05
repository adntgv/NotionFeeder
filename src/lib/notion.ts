import { Client } from '@notionhq/client';
import type { NotionDatabase, NotionProperty, FormField, FieldType, SubmissionData } from './types';
import { v4 as uuid } from 'uuid';

export function getNotionClient(accessToken: string): Client {
  return new Client({ auth: accessToken });
}

export function getNotionOAuthUrl(): string {
  const clientId = process.env.NOTION_CLIENT_ID;
  const redirectUri = process.env.NOTION_REDIRECT_URI;
  return `https://api.notion.com/v1/oauth/authorize?client_id=${clientId}&response_type=code&owner=user&redirect_uri=${encodeURIComponent(redirectUri || '')}`;
}

export async function exchangeCodeForToken(code: string): Promise<{
  access_token: string;
  workspace_name: string;
  workspace_id: string;
}> {
  const clientId = process.env.NOTION_CLIENT_ID!;
  const clientSecret = process.env.NOTION_CLIENT_SECRET!;
  const redirectUri = process.env.NOTION_REDIRECT_URI!;

  const response = await fetch('https://api.notion.com/v1/oauth/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
    },
    body: JSON.stringify({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Notion OAuth failed: ${error}`);
  }

  return response.json();
}

export async function listDatabases(accessToken: string): Promise<NotionDatabase[]> {
  const notion = getNotionClient(accessToken);

  const response = await notion.search({
    filter: { property: 'object', value: 'database' },
    page_size: 50,
  });

  return response.results
    .filter((r): r is Extract<typeof r, { object: 'database' }> => r.object === 'database')
    .map((db) => {
      const titleProp = (db as Record<string, unknown>).title as Array<{ plain_text: string }> | undefined;
      const title = titleProp?.[0]?.plain_text || 'Untitled';
      const icon = (db as Record<string, unknown>).icon as { type: string; emoji?: string } | null;

      const properties: NotionProperty[] = [];
      const props = (db as Record<string, unknown>).properties as Record<string, Record<string, unknown>>;
      for (const [name, prop] of Object.entries(props)) {
        const notionProp: NotionProperty = {
          id: prop.id as string,
          name,
          type: prop.type as string,
        };

        if (prop.type === 'select' && prop.select) {
          const selectConfig = prop.select as { options: Array<{ name: string; color: string }> };
          notionProp.options = selectConfig.options;
        }
        if (prop.type === 'multi_select' && prop.multi_select) {
          const msConfig = prop.multi_select as { options: Array<{ name: string; color: string }> };
          notionProp.options = msConfig.options;
        }

        properties.push(notionProp);
      }

      return {
        id: db.id,
        title,
        icon: icon?.type === 'emoji' ? icon.emoji || null : null,
        properties,
      };
    });
}

const NOTION_TYPE_MAP: Record<string, FieldType> = {
  title: 'title',
  rich_text: 'rich_text',
  number: 'number',
  select: 'select',
  multi_select: 'multi_select',
  date: 'date',
  checkbox: 'checkbox',
  email: 'email',
  url: 'url',
  phone_number: 'phone_number',
};

export function generateFormFields(database: NotionDatabase): FormField[] {
  return database.properties
    .filter((prop) => NOTION_TYPE_MAP[prop.type])
    .map((prop, index) => ({
      id: uuid(),
      notion_property: prop.name,
      notion_type: prop.type,
      label: prop.name,
      type: NOTION_TYPE_MAP[prop.type],
      required: prop.type === 'title',
      description: '',
      placeholder: `Enter ${prop.name.toLowerCase()}...`,
      options: prop.options?.map((o) => o.name),
      order: index,
      visible: true,
    }));
}

export function buildNotionProperties(
  fields: FormField[],
  data: SubmissionData
): Record<string, unknown> {
  const properties: Record<string, unknown> = {};

  for (const field of fields) {
    const value = data[field.id];
    if (value === undefined || value === '' || value === null) continue;

    switch (field.notion_type) {
      case 'title':
        properties[field.notion_property] = {
          title: [{ text: { content: String(value) } }],
        };
        break;
      case 'rich_text':
        properties[field.notion_property] = {
          rich_text: [{ text: { content: String(value) } }],
        };
        break;
      case 'number':
        properties[field.notion_property] = {
          number: Number(value),
        };
        break;
      case 'select':
        properties[field.notion_property] = {
          select: { name: String(value) },
        };
        break;
      case 'multi_select':
        properties[field.notion_property] = {
          multi_select: (Array.isArray(value) ? value : [value]).map((v) => ({
            name: String(v),
          })),
        };
        break;
      case 'date':
        properties[field.notion_property] = {
          date: { start: String(value) },
        };
        break;
      case 'checkbox':
        properties[field.notion_property] = {
          checkbox: Boolean(value),
        };
        break;
      case 'email':
        properties[field.notion_property] = {
          email: String(value),
        };
        break;
      case 'url':
        properties[field.notion_property] = {
          url: String(value),
        };
        break;
      case 'phone_number':
        properties[field.notion_property] = {
          phone_number: String(value),
        };
        break;
    }
  }

  return properties;
}
