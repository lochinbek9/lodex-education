// Birlashtirish maydoni va uning ko'rinishi: natija ko'rsatilganda maydon o'rnida qiymat chiqadi, hujjat o'zgarmaydi
import { Extension, Node } from '@tiptap/core';
import { Plugin } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { letters, mailOf, valueOf } from './mail.js';

export const mailKit = () => [
  Node.create({
    name: 'mfield', group: 'inline', inline: true, atom: true, selectable: true,
    addAttributes: () => ({ name: { default: '', parseHTML: e => e.getAttribute('data-name') || '', renderHTML: a => ({ 'data-name': a.name }) }, text: { default: '', parseHTML: e => e.textContent, renderHTML: () => ({}) } }),
    parseHTML: () => [{ tag: 'span[data-name]' }],
    renderHTML: ({ node, HTMLAttributes }) => ['span', { class: 'w-field w-merge', ...HTMLAttributes }, ['i', node.attrs.text]],
    renderText: ({ node }) => node.attrs.text,
  }),
  Extension.create({
    name: 'mailPreview',
    addProseMirrorPlugins: () => [new Plugin({ props: {
      decorations({ doc }) {
        const m = mailOf(doc.attrs);
        if (m.show == null) return null;
        const row = letters(m)[m.show], out = [];
        doc.descendants((n, pos) => { if (n.type.name === 'mfield') out.push(Decoration.node(pos, pos + 1, { class: 'w-prev', 'data-v': valueOf(m, row, n.attrs.name) })); });
        return DecorationSet.create(doc, out);
      },
    } })],
  }),
];
