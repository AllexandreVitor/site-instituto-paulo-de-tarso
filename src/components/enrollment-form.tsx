"use client";

import { useState, type FormEvent } from "react";

const SCHOOL_WHATSAPP = "5581973149091";

export function EnrollmentForm() {
  const [whatsappLink, setWhatsappLink] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const responsibleName = String(
      formData.get("responsibleName") ?? ""
    ).trim();

    const phone = String(
      formData.get("phone") ?? ""
    ).trim();

    const stage = String(
      formData.get("stage") ?? ""
    );

    const message = [
      "Olá! Tenho interesse em informações sobre matrículas no Instituto Paulo de Tarso.",
      "",
      `Nome do responsável: ${responsibleName}`,
      `Telefone para contato: ${phone}`,
      stage
        ? `Etapa de ensino desejada: ${stage}`
        : "Etapa de ensino: Não informada",
      "",
      "Aguardo o contato da equipe. Obrigado(a)!"
    ].join("\n");

    const link =
      `https://wa.me/${SCHOOL_WHATSAPP}?text=${encodeURIComponent(message)}`;

    setWhatsappLink(link);

    const whatsappWindow = window.open(link, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    }
  }

  return (
    <form
      className="enrollment-form"
      onSubmit={handleSubmit}
    >
      <div className="form-heading">
        <span className="eyebrow">
          Faça seu contato
        </span>

        <h3>Solicite informações sobre matrículas.</h3>

        <p>
          Preencha os campos abaixo. Nossa equipe poderá
          conversar com você pelo WhatsApp.
        </p>
      </div>

      <div className="form-field">
        <label htmlFor="responsibleName">
          Nome do responsável *
        </label>

        <input
          id="responsibleName"
          name="responsibleName"
          type="text"
          placeholder="Digite seu nome completo"
          autoComplete="name"
          maxLength={100}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="phone">
          Seu telefone / WhatsApp *
        </label>

        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="(81) 99999-9999"
          autoComplete="tel"
          inputMode="tel"
          minLength={10}
          maxLength={20}
          required
        />

        <small>
          Informe um número no qual nossa equipe
          possa entrar em contato.
        </small>
      </div>

      <div className="form-field">
        <label htmlFor="stage">
          Etapa de ensino de interesse
          <span className="optional-label">Opcional</span>
        </label>

        <select
          id="stage"
          name="stage"
          defaultValue=""
        >
          <option value="">
            Selecione uma etapa
          </option>

          <option value="Educação Infantil">
            Educação Infantil
          </option>

          <option value="Ensino Fundamental - Anos Iniciais">
            Ensino Fundamental - Anos Iniciais
          </option>

          <option value="Ensino Fundamental - Anos Finais">
            Ensino Fundamental - Anos Finais
          </option>

          <option value="Ainda não sei">
            Ainda não sei
          </option>
        </select>
      </div>

      <button
        type="submit"
        className="button button-primary enrollment-submit"
      >
        Continuar pelo WhatsApp →
      </button>

      {whatsappLink && (
        <div className="whatsapp-feedback" role="status">
          <strong>Mensagem preparada!</strong>

          <p>
            Confira os dados no WhatsApp e toque em
            Enviar para concluir seu contato.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            Abrir WhatsApp novamente
          </a>
        </div>
      )}

      <p className="form-privacy">
        Seus dados serão utilizados para atendimento
        da sua solicitação. Ao continuar, você será
        direcionado ao WhatsApp da escola. O site não
        armazena essas informações.
      </p>
    </form>
  );
}