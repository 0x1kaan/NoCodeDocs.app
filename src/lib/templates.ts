export const TEMPLATES: Record<string, string> = {
    "NoDocs Official Docs Template": `
# NoDocs User Guide & Documentation

**Welcome to NoDocs** — No-code documentation builder with Notion-style blocks + powerful task & database tools.

## Quick Start

1. Sign up / Log in
2. Dashboard → **New Project** → İsim, açıklama ve logo yükle
3. Proje açıldığında editor hazır!

## Core Features

### Block Editor (Notion-like)
- Slash commands (\`/heading\`, \`/todo\`, \`/table\`, \`/image\`, \`/embed\`…)
- Drag & drop bloklar
- Markdown paste & export
- Inline formatting (B, I, U, renk, hizalama)

### Inline Task Creation (@task)
- Herhangi bir cümlede \`@task\` yaz → anında Kanban kartı oluşur
- Kart otomatik olarak Tasks veritabanına bağlanır (bi-directional)
- Başlık, description, assignee, due date, status otomatik alınır

### Relational Databases
- \`/database\` yaz → Tasks, Features, Bugs, API Endpoints oluştur
- Relation property ile sayfaları görevlere bağla
- Rollup (toplam story points, en yakın deadline…)

### Multiple Views
- **Kanban** → durum takibi
- **Gantt / Timeline** → sprint planlama
- **List** → hızlı düzenleme
- **Calendar** → deadline takibi
- Custom fields: Story Points, Priority (P0-P3), Environment (Prod/Staging/QA), Labels

### Realtime Collaboration
- Aynı sayfada birden fazla kişi aynı anda çalışabilir
- Değişiklikler anında yansır

### Publishing
- **Publish** butonu → \`projen.nodocs.io/slug\` public link
- Custom domain bağla
- Branding kaldır (Pro plan)

### Export
- Markdown
- PDF (güzel formatlı)

## Pricing
- **Free**: 3 proje, NoDocs branding
- **Pro** ($9/ay): Unlimited + AI + custom domain + export
- **Team** ($29/ay): Multi-user collab

## Keyboard Shortcuts
- Cmd/Ctrl + K → Command palette
- Cmd/Ctrl + B → Bold
- @task → Task oluştur
- / → Slash menu

## FAQ
- Realtime çalışmıyor mu? → İki sekme açıp test et.
- Logo yüklenmiyor mu? → PNG/JPG, max 5MB.
- Stripe ödemesi nasıl? → Pricing sayfasından.

## Support
Sorun yaşarsan sağ sidebar → Comments’a yaz veya X’te @0xikaan etiketle.

Made with ❤️ by Yigit.eth
`
};
