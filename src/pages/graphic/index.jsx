import grafico1 from "../../assets/grafico1.jpg";
import grafico2 from "../../assets/grafico2.jpg";

export default function Graphic() {
  return (
    <section id="graphics">
      <div className="graphic">
        <div className="title">
          Gráfico sobre a quantidade de plástico descartado pelo Brasil no mar:
        </div>
        <img src={grafico1} alt="gráfico o nivel de produção de plastico" />
        <div className="description">
          <p>
            De acordo com dados da Oceana, divulgados também pela Agência
            Brasil, em 2024 o Brasil despejou cerca de 1,3 milhão de toneladas
            de plástico nos oceanos. Esse valor corresponde a aproximadamente 8%
            de toda a poluição plástica mundial.
          </p>
          <p>
            A poluição plástica é um desafio urgente para a preservação dos
            oceanos, trazendo sérias consequências para a vida marinha e para os
            ecossistemas costeiros. Além de ameaçar diretamente inúmeras
            espécies, o plástico pode entrar na cadeia alimentar, colocando em
            risco a pesca e a segurança alimentar de milhões de pessoas.
          </p>
          <p>
            Diante desse cenário, soluções eficazes para conter o lixo antes que
            ele chegue ao mar são fundamentais para proteger o equilíbrio
            ambiental e a biodiversidade marinha.
          </p>
        </div>
      </div>

      <div className="graphic">
        <div className="title">
          Gráfico sobre o resultado esperado do projeto:
        </div>
        <img
          src={grafico2}
          alt="gráfico sobre o resultado experado do projeto"
        />
        <div className="description">
          <p>
            Esse gráfico compara a quantidade de plástico nos oceanos
            brasileiros antes e depois da instalação do projeto com redes nos
            bueiros.
          </p>
          <li>
            Antes do projeto: A barra rosa mostra que havia cerca de 1,3 milhão
            de toneladas de plástico chegando aos oceanos brasileiros.
          </li>
          <li>
            Resultado experado do projeto: A barra verde mostra uma queda
            drástica para 0,25 milhão de toneladas, o que significa uma redução
            de mais de 80%.
          </li>
          <p>
            Essa diferença evidencia que a engenhoca é altamente eficaz para
            reter resíduos sólidos antes que eles cheguem ao mar, ajudando a
            preservar a vida marinha e reduzir a poluição costeira.
          </p>
        </div>
      </div>
    </section>
  );
}
