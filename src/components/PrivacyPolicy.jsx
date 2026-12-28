import { Link } from "react-router-dom";
import { siteConfig } from "../data/site";

function PrivacyPolicy() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <Link to="/" className="privacy-back">
          Voltar ao site
        </Link>

        <p className="eyebrow"><span />Informações do site</p>
        <h1>Política de privacidade</h1>
        <p className="privacy-updated">Última atualização: 1 de julho de 2026</p>

        <section>
          <h2>Identificação do responsável</h2>
          <p>
            Este site é mantido pela Dra. Jordana de Paula, {siteConfig.cro}.
            Para solicitações relacionadas à privacidade, entre em contato por
            {` ${siteConfig.email}`} ou pelo WhatsApp {siteConfig.whatsappDisplay}.
          </p>
        </section>

        <section>
          <h2>Dados coletados</h2>
          <p>
            Este site institucional não possui formulários, área de login,
            agendamento online ou coleta ativa de dados pessoais. Links externos,
            como WhatsApp e Instagram, seguem as políticas das respectivas
            plataformas.
          </p>
        </section>

        <section>
          <h2>Finalidade</h2>
          <p>
            As informações apresentadas têm finalidade institucional e servem
            para facilitar o contato de pacientes e visitantes interessados em
            conhecer os tratamentos e canais de atendimento.
          </p>
        </section>

        <section>
          <h2>Direitos do titular</h2>
          <p>
            Nos termos da LGPD, titulares podem solicitar acesso, correção,
            atualização ou exclusão de dados pessoais eventualmente tratados em
            canais de atendimento vinculados à profissional.
          </p>
        </section>

        <section>
          <h2>Cookies e analytics</h2>
          <p>
            Não há uso de cookies analíticos nesta versão. Caso ferramentas de
            analytics sejam adicionadas, um aviso de consentimento será exibido
            antes da ativação de cookies não essenciais.
          </p>
        </section>
      </div>
    </main>
  );
}

export default PrivacyPolicy;
