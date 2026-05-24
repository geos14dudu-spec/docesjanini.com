export default function FoodMarketplaceApp() {
  const products = [
    {
      id: 1,
      name: 'Licor Artesanal de Chocolate',
      price: 'R$ 35,00',
      stock: 12,
      image:
        'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Bolo de Cenoura Gourmet',
      price: 'R$ 50,00',
      stock: 8,
      image:
        'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Brownie Artesanal',
      price: 'R$ 12,00',
      stock: 35,
      image:
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-pink-50 text-gray-900">
      <header className="bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight">
                Doces <span className="text-white/90 italic">Janini</span>
              </h1>

              <div className="mt-2 flex items-center gap-2">
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                  Premium
                </span>

                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                  Delivery
                </span>
              </div>
            </div>
            <p className="text-sm opacity-90">
              Confeitaria artesanal premium • Encomendas • Delivery • Marketplace • WhatsApp Web
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-white text-pink-600 px-4 py-2 rounded-xl font-semibold shadow">
              Entrar
            </button>

            <button className="bg-black text-white px-4 py-2 rounded-xl font-semibold shadow">
              Minha Conta
            </button>

            {/* ADMIN AUTOMÁTICO */}
            {/* Se o e-mail for geos14dudu@gmail.com o sistema libera acesso administrativo automaticamente */}
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-r from-pink-500 to-rose-400 rounded-3xl p-10 text-white shadow-2xl">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-bold leading-tight">
              Peça doces incríveis com entrega rápida no celular ou computador.
            </h2>

            <p className="mt-5 text-lg opacity-95">
              Plataforma profissional estilo iFood e OLX feita para vendas, encomendas e delivery de comida artesanal.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-white text-pink-600 px-6 py-3 rounded-2xl font-bold shadow-lg">
                Comprar Agora
              </button>

              <button className="bg-black text-white px-6 py-3 rounded-2xl font-bold shadow-lg">
                Fazer Pedido
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Mais pedidos da Doces Janini</h2>
            <p className="text-gray-600">
              Bolos, doces e licores artesanais preparados sob encomenda.
            </p>
          </div>

          <input
            type="text"
            placeholder="Pesquisar produtos..."
            className="border border-pink-200 rounded-2xl px-5 py-3 w-72 shadow-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:scale-[1.02] transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">{product.name}</h3>

                  <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
                    Estoque: {product.stock}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-2xl font-bold text-pink-600">
                    {product.price}
                  </span>

                  <div className="flex gap-3">
                    <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-2xl font-semibold shadow-lg">
                      Comprar
                    </button>

                    <button className="bg-pink-500 hover:bg-orange-600 text-white px-5 py-3 rounded-2xl font-semibold shadow-lg">
                      Encomendar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-pink-600">
            Faça seu pedido de forma rápida e segura
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Faça login para pedir doces, acompanhar encomendas e receber ofertas especiais da Doces Janini.
          </p>

          <div className="flex flex-col md:flex-row gap-5 justify-center mt-10">
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl text-lg">
              Continuar com E-mail
            </button>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl text-lg">
              Continuar com Facebook
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-black rounded-3xl p-10 text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-bold leading-tight">
                PIX Automático estilo iFood
              </h2>

              <p className="mt-5 text-lg opacity-90">
                O sistema aprova automaticamente o pedido após confirmação do PIX pelo Mercado Pago.
              </p>

              <ul className="mt-6 space-y-3 text-lg">
                <li>✔ QR Code automático</li>
                <li>✔ PIX copia e cola</li>
                <li>✔ Aprovação automática após pagamento PIX</li>
                <li>✔ Mercado Pago integrado</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 text-black">
              <h3 className="text-2xl font-bold mb-5">
                Pagamento automático estilo iFood
              </h3>

              <div className="bg-gray-100 rounded-2xl p-5">
                <div className="flex justify-between mb-3">
                  <span>Produto</span>
                  <span>Licor Premium</span>
                </div>

                <div className="flex justify-between mb-3">
                  <span>Total</span>
                  <span className="font-bold">R$ 35,00</span>
                </div>

                <div className="mt-6 border rounded-2xl p-6 text-center bg-white">
                  <div className="w-40 h-40 bg-gray-200 mx-auto rounded-xl flex items-center justify-center text-sm">
                    QR CODE PIX AUTOMÁTICO
                  </div>

                  <button className="mt-5 bg-green-600 text-white px-6 py-3 rounded-2xl font-bold">
                    Copiar PIX
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-pink-600 text-white py-10 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold">Doces Janini</h2>
            <p className="opacity-90">
              Plataforma profissional de vendas online com integração WhatsApp Web.
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://wa.me/5571996107246"
              target="_blank"
              className="bg-white text-pink-600 px-5 py-3 rounded-2xl font-bold shadow-lg"
            >
              WhatsApp Web
            </a>

            <button className="bg-black text-white px-5 py-3 rounded-2xl font-bold shadow-lg">
              Minha Conta
            </button>
          </div>
        </div>
      </footer>
    </div>
  );


}
