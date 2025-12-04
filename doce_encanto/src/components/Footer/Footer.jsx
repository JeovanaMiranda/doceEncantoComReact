import logoVertical from "../../assets/img/logos/LogoVertical.png";
import telefone from "../../assets/img/icones/telefoneIcone.png";
import email from "../../assets/img/icones/emailIcone.png";
import endereco from "../../assets/img/icones/enderecoIcone.png";
import whatsapp from "../../assets/img/icones/whatsappIcone.png";
import instagram from "../../assets/img/icones/instagramIcone.png";
import facebook from "../../assets/img/icones/facebookIcone.png";
import seta from "../../assets/img/icones/seta.png";
import "./Footer.css";

function Footer() {
  return (
    <footer>
        <section className="logo-info">
            <div className="logo-div">
                <img src={logoVertical} alt="Logo Doce Encanto" className="logo" />
            </div>
            <section className="informacoes">
                <section className="informacao-area">
                <h2>CONTATO</h2>
                <div className="item">
                    <img
                    src={telefone}
                    alt="Ícone de telefone"
                    className="icone-informacao"
                    />
                    <span className="conteudo">(77) 99849-7238</span>
                </div>
                <div className="item">
                    <img
                    src={email}
                    alt="Ícone de email"
                    className="icone-informacao"
                    />
                    <span className="conteudo">confeitaria@gmail.com</span>
                </div>
                <div className="item">
                    <img
                    src={endereco}
                    alt="Ícone de endereço"
                    className="icone-informacao"
                    />
                    <span className="conteudo">Rua encanto, nº 307</span>
                </div>
                </section>
                <nav className="links-uteis">
                <h2>LINKS ÚTEIS</h2>
                <ul>
                    <li>
                    <a href="#cardapio">Cardápio</a>
                    </li>
                    <li>
                    <a href="#feedback">Feedback</a>
                    </li>
                    <li>
                    <a href="#quem-somos">Quem Somos</a>
                    </li>
                </ul>
                </nav>
                <section className="informacao-area">
                <h2>REDES SOCIAIS</h2>
                <div className="item">
                    <img
                    src={instagram}
                    alt="Ícone do Instagram"
                    className="icone-informacao"
                    />
                    <span className="conteudo">Instagram</span>
                </div>
                <div className="item">
                    <img
                    src={facebook}
                    alt="Ícone do Facebook"
                    className="icone-informacao"
                    />
                    <span className="conteudo">Facebook</span>
                </div>
                <div className="item">
                    <img
                    src={whatsapp}
                    alt="Ícone do WhatsApp"
                    className="icone-informacao"
                    />
                    <span className="conteudo">Whatsapp</span>
                </div>
                </section>
            </section>
        </section>
        <section className="copyright">
            copyright© 2025 Doce Encanto
            <div className="botaoTopo">
                <p>Volte ao topo</p>
                <img src={seta} class="icone-informacao"/>
            </div>
        </section>
    </footer>
  );
}
export default Footer;
