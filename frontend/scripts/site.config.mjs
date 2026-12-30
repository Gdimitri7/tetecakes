export const SITE = {
  name: "Tete Cake's",
  shortName: 'Tete Cake\'s',
  whatsapp: '15552036612',
  whatsappLink: 'https://wa.me/15552036612',
  url: 'https://tetecakess.netlify.app',
  year: 2024,
  instagram: 'https://instagram.com/tetecakes',
  phone: '+1 (555) 203-6612',
  ogImage: '/imagens/brownie-classico.jpeg',
  address: {
    street: '[EXEMPLO: Rua, bairro]',
    city: 'São Luís',
    state: 'MA',
    country: 'BR'
  }
};

function canonical(file) {
  const slug = file === 'index.html' ? '' : file.replace('.html', '');
  return `${SITE.url}/${slug}`;
}

function bakeryJsonLd(title, description, image) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: SITE.shortName,
    description,
    url: SITE.url,
    telephone: SITE.phone,
    image: `${SITE.url}${image}`,
    sameAs: [SITE.instagram],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      addressCountry: SITE.address.country
    }
  };
}

function productJsonLd(name, description, image) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: `${SITE.url}${image}`,
    url: `${SITE.url}/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    brand: { '@type': 'Brand', name: SITE.shortName }
  };
}

export const PAGES = [
  {
    id: 'home',
    file: 'index.html',
    title: "Tete Cake's | Brownies artesanais sob encomenda em São Luís",
    description: "Brownies artesanais feitos à mão em São Luís, MA. Encomende pelo WhatsApp e transforme momentos em afeto e cacau.",
    ogImage: '/imagens/brownie-classico.jpeg',
    jsonLd: bakeryJsonLd("Tete Cake's", "Brownies artesanais feitos à mão em São Luís, MA.", '/imagens/brownie-classico.jpeg')
  },
  {
    id: 'cardapio',
    file: 'cardapio.html',
    title: "Cardápio | Tete Cake's",
    description: "Explore nossas categorias de doces, personalizados e outras delícias artesanais e encomende pelo WhatsApp.",
    ogImage: '/imagens/brownie-festa.jpeg',
    jsonLd: bakeryJsonLd("Cardápio | Tete Cake's", "Catálogo por categorias da Tete Cake's.", '/imagens/brownie-festa.jpeg')
  },
  {
    id: 'brownie-classico',
    file: 'brownie-classico.html',
    title: "O Clássico de Camadas | Brownie da Tete Cake's",
    description: "Brownie denso com recheio de brigadeiro branco e preto, finalizado com mini-brownies de chocolate.",
    ogImage: '/imagens/brownie-classico.jpeg',
    jsonLd: productJsonLd('O Clássico de Camadas', 'Brownie denso com recheio de brigadeiro branco e preto.', '/imagens/brownie-classico.jpeg')
  },
  {
    id: 'brownie-festa',
    file: 'brownie-festa.html',
    title: "O Brownie de Festa | Brownie da Tete Cake's",
    description: "Naked brownie coberto com brigadeiro gourmet, morangos frescos e Kinder Bueno. Ideal para comemorações.",
    ogImage: '/imagens/brownie-festa.jpeg',
    jsonLd: productJsonLd('O Brownie de Festa', 'Naked brownie com brigadeiro gourmet, morangos e Kinder Bueno.', '/imagens/brownie-festa.jpeg')
  },
  {
    id: 'brownie-amor',
    file: 'brownie-amor.html',
    title: "Mimo de Coração | Brownie da Tete Cake's",
    description: "Mini-brownies em formato de coração com cobertura texturizada de brigadeiro rosa e confeitos delicados.",
    ogImage: '/imagens/brownie-amor.jpeg',
    jsonLd: productJsonLd('Mimo de Coração', 'Mini-brownies de coração com cobertura rosa e confeitos.', '/imagens/brownie-amor.jpeg')
  },
  {
    id: 'brownie-degustacao',
    file: 'brownie-degustacao.html',
    title: "Caixa de Degustação | Brownie da Tete Cake's",
    description: "Caixa com mini brownies para provar vários sabores. Perfeita para presentear e compartilhar.",
    ogImage: '/imagens/caixa-degustacao.jpeg',
    jsonLd: productJsonLd('Caixa de Degustação', 'Caixa com mini brownies para compartilhar.', '/imagens/caixa-degustacao.jpeg')
  },
  {
    id: 'doce',
    file: 'doce.html',
    title: "Doce | Tete Cake's",
    description: "Veja os detalhes de um doce artesanal da Tete Cake's e encomende pelo WhatsApp.",
    ogImage: '/imagens/brownie-classico.jpeg',
    jsonLd: bakeryJsonLd("Doce | Tete Cake's", "Detalhes de um doce artesanal.", '/imagens/brownie-classico.jpeg')
  },
  {
    id: 'admin',
    file: 'admin.html',
    title: "Área da dona | Tete Cake's",
    description: "Painel de edição do catálogo de doces da Tete Cake's.",
    ogImage: '/imagens/logo.jpeg',
    jsonLd: null
  },
  {
    id: 'sobre',
    file: 'sobre.html',
    title: "Sobre a Tete Cake's | Afeto e Cacau",
    description: "Conheça a história da Tete Cake's: uma marca de brownies artesanais nascida em 2024 em São Luís.",
    ogImage: '/imagens/logo.jpeg',
    jsonLd: bakeryJsonLd("Sobre a Tete Cake's", "História e valores da Tete Cake's.", '/imagens/logo.jpeg')
  },
  {
    id: 'como-encomendar',
    file: 'como-encomendar.html',
    title: "Como Encomendar | Tete Cake's",
    description: "Passo a passo para encomendar brownies artesanais da Tete Cake's pelo WhatsApp.",
    ogImage: '/imagens/brownie-classico.jpeg',
    jsonLd: bakeryJsonLd("Como Encomendar | Tete Cake's", "Passo a passo para encomendar brownies.", '/imagens/brownie-classico.jpeg')
  },
  {
    id: 'faq',
    file: 'faq.html',
    title: "Perguntas Frequentes | Tete Cake's",
    description: "Tire suas dúvidas sobre encomendas, prazos, conservação e pagamento dos brownies da Tete Cake's.",
    ogImage: '/imagens/brownie-classico.jpeg',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Como faço uma encomenda?', acceptedAnswer: { '@type': 'Answer', text: 'Basta clicar no botão de WhatsApp e enviar o sabor, a quantidade e a data de entrega desejados.' } },
        { '@type': 'Question', name: 'Qual o prazo mínimo?', acceptedAnswer: { '@type': 'Answer', text: '[EXEMPLO: Prazo mínimo de 24 horas, sujeito à agenda da semana.]' } },
        { '@type': 'Question', name: 'Como conservar o brownie?', acceptedAnswer: { '@type': 'Answer', text: '[EXEMPLO: Manter em local fresco e seco, fora da geladeira, por até 5 dias.]' } },
        { '@type': 'Question', name: 'Vocês entregam em toda a cidade?', acceptedAnswer: { '@type': 'Answer', text: '[EXEMPLO: Entregas em São Luís conforme região e taxa; consulte no WhatsApp.]' } }
      ]
    }
  },
  {
    id: 'contato',
    file: 'contato.html',
    title: "Contato | Tete Cake's",
    description: "Fale com a Tete Cake's pelo WhatsApp e acompanhe novidades pelo Instagram.",
    ogImage: '/imagens/logo.jpeg',
    jsonLd: bakeryJsonLd("Contato | Tete Cake's", "Fale com a Tete Cake's pelo WhatsApp.", '/imagens/logo.jpeg')
  },
  {
    id: '404',
    file: '404.html',
    title: "Página não encontrada | Tete Cake's",
    description: "Ops! A página que você procura não foi encontrada. Volte para o início ou fale pelo WhatsApp.",
    ogImage: '/imagens/logo.jpeg',
    jsonLd: null
  }
].map((p) => ({ ...p, canonical: canonical(p.file) }));
