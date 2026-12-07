import { contato } from '../config/contato'

// Monta o link que abre o WhatsApp com uma mensagem já escrita.
// Exemplo do resultado:
// https://wa.me/5561981726018?text=Ol%C3%A1%2C%20Fabio!...
//
// encodeURIComponent = transforma espaços e acentos num formato
// que o link entende (o espaço vira %20, por exemplo).
export function linkWhatsApp(mensagem: string = contato.mensagemPadrao): string {
  return `https://wa.me/${contato.whatsappNumero}?text=${encodeURIComponent(mensagem)}`
}
