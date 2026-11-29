/**
 * CONFIGURACIÓN CENTRAL DEL SITIO
 * ------------------------------------------------------------
 * Todo lo que cambia de un cliente a otro está en este archivo:
 * marca y SEO, dirección de publicación y canales de contacto.
 * Los textos de cada sección están en `content.ts`.
 */

export const site = {
  name: 'Brisa Caribe Experiences',
  shortName: 'Brisa Caribe',
  /**
   * Concepto demostrativo. Mientras sea `true`:
   * - la página lleva `noindex` (no debe aparecer en buscadores como si fuera un negocio real);
   * - se muestran los avisos de demostración en el hero, el formulario y el pie.
   * Cámbialo a `false` solo cuando la web sea de un negocio real con datos verificados.
   */
  isDemo: true,
  lang: 'es',
  locale: 'es_DO',
  title: 'Brisa Caribe Experiences · Excursiones privadas en Punta Cana',
  description:
    'Concepto de web para una marca ficticia de experiencias, excursiones y traslados privados en Punta Cana y la costa este dominicana.',
  /** Color de la barra del navegador en móviles (igual al fondo de la página). */
  themeColor: '#F4EFE6',
};

/**
 * PUBLICACIÓN
 * URL pública donde vive la web. Alimenta la etiqueta canonical y las de Open Graph.
 * - GitHub Pages (actual): url 'https://haderchr.github.io' y base '/brisa-caribe-experiences'.
 * - Dominio propio del cliente: url 'https://www.dominio-del-cliente.com' y base '/'.
 */
export const deploy = {
  url: 'https://haderchr.github.io',
  base: '/brisa-caribe-experiences',
};

/**
 * CONTACTO
 * Vacío a propósito: la marca es ficticia y no se publica ningún dato inventado.
 * - whatsapp: número en formato internacional, solo dígitos (código de país + número, sin «+»).
 * - email: correo real del negocio.
 * - instagram / facebook / tiktok: URL completa del perfil.
 * - address: zona o calle que el negocio quiera mostrar.
 *
 * Con `whatsapp` (o, en su defecto, `email`) configurado, el formulario abre la conversación
 * con la consulta ya redactada. Sin ninguno, funciona en modo demostración y no envía nada.
 */
export const contact = {
  whatsapp: '',
  email: '',
  instagram: '',
  facebook: '',
  tiktok: '',
  address: '',
};
