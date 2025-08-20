import logo from '../../assets/logo.png'

export default function Information() {
  return (
    <section id="information">
      <div className="title">Sobre:</div>
      <div className="content">
        <p>
          O FiltraMar é um sistema inovador de filtragem que tem como objetivo
          reduzir a poluição marinha causada pelo descarte de resíduos nos
          esgotos e rios.
        </p>
        <p>
          Ele funciona por meio de três peneiras de diferentes espessuras,
          feitas de aço inox ou liga de estanho – materiais escolhidos por sua
          durabilidade e resistência à oxidação. Essas peneiras são instaladas
          separadamente em uma tubulação.
        </p>
        <p>
          Entre cada peneira, há camadas de cascalho e areia, responsáveis por
          reter resíduos menores que poderiam escapar. Para garantir a
          manutenção eficiente, cada peneira possui um sistema de sensores de
          peso. Quando a capacidade máxima é atingida, um alerta é
          automaticamente enviado para a Limpurb, indicando que está na hora de
          realizar a troca das peneiras.
        </p>
        <p>
         Dessa forma, o FiltraMar contribui para a preservação dos oceanos e
          para um meio ambiente mais limpo e sustentável.
        </p>
      </div>
      <img src={logo} alt="logo do site" />
    </section>
  );
}
