import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";

const Vitrine = () => {
  useEffect(() => {
    // Prevenir scroll na página principal
    const html = document.documentElement;
    const body = document.body;
    
    html.style.overflow = "hidden";
    html.style.height = "100%";
    body.style.overflow = "hidden";
    body.style.height = "100%";
    body.style.margin = "0";
    body.style.padding = "0";

    // Cleanup ao desmontar
    return () => {
      html.style.overflow = "";
      html.style.height = "";
      body.style.overflow = "";
      body.style.height = "";
      body.style.margin = "";
      body.style.padding = "";
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Demonstração de Vitrine - Green Effect</title>
        <meta name="description" content="Confira nossa vitrine completa de produtos" />
      </Helmet>

      {/* Header fixo no topo */}
      <Header />

      {/* Iframe ocupando o espaço entre header e badge */}
      <iframe
        src="https://greeneffect.egestor.com.br/vitrine/"
        title="Vitrine Green Effect"
        className="fixed top-20 left-0 right-0 w-full border-none"
        style={{
          height: "calc(100vh - 143px)",
          bottom: "63px",
          zIndex: 0,
        }}
        allowFullScreen
      />
    </>
  );
};

export default Vitrine;
