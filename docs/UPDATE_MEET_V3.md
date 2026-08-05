# Atualização V3 — Meet the Teacher

Esta atualização substitui páginas inteiras do portfólio usadas como imagens por texto nativo em HTML, fotos individuais, cards responsivos e capturas de aula recortadas.

## Arquivos alterados

```text
index.html
meet-the-teacher/index.html
assets/css/styles.css
assets/img/meet/
```

## Como aplicar o patch

1. Baixe e extraia `teacher-loram-meet-v3-patch.zip`.
2. Copie tudo que estiver dentro da pasta extraída.
3. Cole na raiz do seu repositório local `teacher-loram-practice-github-pages`.
4. Escolha substituir os arquivos existentes.

A raiz correta contém:

```text
.git
index.html
assets/
activities/
meet-the-teacher/
practice-hub/
```

## Teste local

```bash
python -m http.server 8000
```

Abra:

```text
http://localhost:8000/meet-the-teacher/
```

Finalize com `Ctrl + C`.

## Publicação

```bash
git status
git add .
git commit -m "Rebuild Meet the Teacher with native content and photos"
git push
```

Página publicada:

```text
https://loram93.github.io/teacher-loram-practice/meet-the-teacher/
```

## Privacidade

As capturas das aulas foram recortadas para não mostrar alunos, nomes ou painéis de participantes. Apenas o material compartilhado aparece no site.
