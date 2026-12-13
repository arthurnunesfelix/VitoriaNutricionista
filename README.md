# Vitoria Felix | Nutrição
Use Node 22 e npm. Execute `npm ci` e `npm run dev`. Para validar TypeScript e gerar dist, execute `npm run build`.

## Revisão
Edite config.ts antes de publicar.
- whatsapp recebe 55 + DDD + telefone, apenas dígitos. Teste os destinos e mensagens antes de divulgar.
- crn recebe a identificação completa com a região. instagramUrl recebe o endereço HTTPS do perfil.
- Confira a grafia da rua, preencha cityState e altere confirmed para true somente após confirmação. Isso ativa o link externo do Maps.
- Salve retratos autorizados em public/fotos, de preferência WebP vertical. Use caminhos como /fotos/capa.webp em heroPhoto e /fotos/perfil.webp em aboutPhoto. O campo aboutPhoto alimenta a miniatura e o retrato real. Mantenha heroPhoto para a composição transparente. As imagens de alimentos foram geradas por IA.
- Confira copy.ts, prazos, serviços, política de privacidade e identificação profissional com Vitoria. Revise as regras aplicáveis do CFN e CRN antes da divulgação. Não há pixels, formulários ou analytics.
- Deixe domain vazio durante a revisão. Isso desativa a indexação solicitada aos buscadores, mas não restringe acesso. Para lançamento, preencha a URL HTTPS da raiz. O build gera robots.txt, sitemap.xml e metadados. Refaça o build após cada alteração.

## Vercel
Extraia o ZIP e envie os arquivos da raiz para um repositório Git. Importe o repositório na Vercel e selecione Vite. Use npm run build e saída dist. Não são necessárias variáveis de ambiente. Valide a prévia com a profissional antes de divulgar.
