Biografia Interativa — Prof. Ewerton Cercal

Página web biográfica e interativa desenvolvida para a disciplina de **Programação de Aplicativos** da escola **Escola SESI de Referência**, dedicada e aprofundando a trajetória acadêmica, pesquisas interdisciplinares e atuação docente do professor **Ewerton de Oliveira Cercal**.

## Funcionalidades

* **Navegação por Seções:** Menu superior com âncoras internas que direcionam para *Sobre*, *Pesquisas e Atuação Interdisciplinar*, *Frases Icônicas*, *Curiosidades*, *Contato* e *Avalie o Professor*.
* **Sorteador de Frases Icônicas:** Botão interativo que seleciona aleatoriamente citações do professor sobre educação, tecnologia, memória e patrimônio cultural (`Math.random()` + `Math.floor()`).
* **Cópia Rápida de E-mail:** Botão integrado à API `navigator.clipboard` que copia o endereço institucional (`ewerton.cercal@univille.br`) para a área de transferência e exibe uma confirmação temporária na tela por 2 segundos (`setTimeout`).
* **Sistema de Avaliação com Cálculo de Média:** Formulário que valida notas de `0` a `10`, calcula a média acumulada em tempo real com uma casa decimal (`.toFixed(1)`) e exibe feedbacks personalizados com cores dinâmicas conforme a nota atribuída.

## Tecnologias Utilizadas

* **HTML5:** Estruturação semântica (`header`, `nav`, `main`, `section`, `footer`), listas ordenadas/não ordenadas e formulários com validação nativa.
* **CSS3:** Estilização responsiva centralizada (`max-width: 900px`), layout flexível no menu de navegação (`display: flex`), transições suaves (`:hover` e `:active`) e pseudo-classe `:empty` para controle visual dinâmico.
* **JavaScript (Vanilla JS):** Manipulação do DOM (`getElementById`, `textContent`, `style`), escuta de eventos (`submit` e `click`), arrays e temporizadores.

---

## Estrutura de Pastas

```text
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    ├── logo-weverton.png
    └── Ewerton-De-Oliveira-Cercal.webp
