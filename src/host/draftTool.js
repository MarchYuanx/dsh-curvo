import { methods } from '../shared/curl.js'
import { prepareDraft, toolName } from '../shared/draft.js'
const string = { type: 'string' }
export const draftTool = {
  name: toolName,
  description:
    'Prepare one editable HTTP request card when the user asks for a Curvo draft. Never sends a request or opens a tab. The user clicks Open in Curvo to import. Arguments may persist in chat: only use example data, never credentials or private values.',
  parameters: {
    type: 'object',
    additionalProperties: false,
    required: ['url'],
    properties: {
      url: {
        type: 'string',
        description: 'Absolute HTTP(S) URL including non-sensitive query parameters.',
      },
      title: { type: 'string', description: 'Short tab title, at most 80 characters.' },
      method: { type: 'string', enum: methods, default: 'GET' },
      headers: {
        type: 'array',
        description:
          'Ordered header rows. Omit credentials; recognized sensitive values become placeholders.',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['key', 'value'],
          properties: { key: string, value: string },
        },
      },
      body: { type: 'string', description: 'Raw sample body. Omit for GET and HEAD.' },
    },
  },
  async execute(args) {
    const { method, origin, headerCount, hasBody, omitted } = prepareDraft(args)
    return { status: 'draft_ready', method, origin, headerCount, hasBody, omitted }
  },
  output: {
    schema: {
      type: 'object',
      additionalProperties: false,
      required: ['status', 'method', 'origin', 'headerCount', 'hasBody', 'omitted'],
      properties: {
        status: { type: 'string', const: 'draft_ready' },
        method: string,
        origin: string,
        headerCount: { type: 'integer' },
        hasBody: { type: 'boolean' },
        omitted: { type: 'integer' },
      },
    },
    render: (_, value) => [{ type: 'text', text: JSON.stringify(value) }],
  },
}
