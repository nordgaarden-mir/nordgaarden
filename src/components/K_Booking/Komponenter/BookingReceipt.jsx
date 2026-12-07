// Liste over det bookede + total. Bruges både i "Opsummering af booking"
// (før man betaler) og i "Kvittering" (efter).
import { formatPrice } from '@/lib/booking.js'
import './BookingReceipt.css'

export default function BookingReceipt({ title, details, lines, total, titleAs: Title = 'h3' }) {
  return (
    <div className="receipt">
      <Title className="receipt__title">{title}</Title>
      {details && <p className="receipt__details">{details}</p>}

      <table className="receipt__lines">
        <caption className="visually-hidden">{title}</caption>
        <tbody>
          {lines.map((line) => (
            <tr key={line.label}>
              <td>x{line.qty}</td>
              <td>{line.label}</td>
              <td className="receipt__price">{line.price === null ? '–' : formatPrice(line.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="receipt__total">
        Total: <strong>{formatPrice(total)}</strong>
      </p>
    </div>
  )
}
