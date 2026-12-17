/**
 * The card app's Home screen pieces, drawn in its own tokens: the collection value with its
 * 30-day change and chart, and the top of the Movers list. Figures and card pictures come from
 * the Home screen screenshot. Hovering the card marks the chart's high and low, as the app labels them.
 */
export function CardAppPreview() {
  return (
    <div
      className="preview cardapp-art"
      role="img"
      aria-label="The card app's Home screen: a collection value of $39,891.71, down 3.4% over 30 days, a price chart, and the cards that moved most."
    >
      <div className="cardapp-art__screen" aria-hidden="true">
        <div className="cardapp-art__value">
          <strong>$39,891.71</strong>
          <span className="cardapp-art__down">▼ −$1,415.47 (−3.4%) past 30 days</span>
        </div>
        <div className="cardapp-art__plot">
        <svg className="cardapp-art__chart" viewBox="0 0 200 64" preserveAspectRatio="none">
          <path
            className="cardapp-art__area"
            d="M0 4 L6 11 L12 7 L20 9 L30 7 L42 9 L48 14 L55 50 L62 54 L70 57 L77 61 L85 45 L92 47 L190 47 L198 58 L200 60 L200 64 L0 64 Z"
          />
          <path
            className="cardapp-art__line"
            d="M0 4 L6 11 L12 7 L20 9 L30 7 L42 9 L48 14 L55 50 L62 54 L70 57 L77 61 L85 45 L92 47 L190 47 L198 58 L200 60"
          />
        </svg>
        <span className="cardapp-art__mark cardapp-art__mark--high">High $41,307.18</span>
        <span className="cardapp-art__mark cardapp-art__mark--low">Low $39,796.63</span>
        <i className="cardapp-art__dot cardapp-art__dot--high" />
        <i className="cardapp-art__dot cardapp-art__dot--low" />
        </div>
        <div className="cardapp-art__movers">
          <div className="cardapp-art__head">Movers, past 30 days</div>
          {[
            ["Gyarados", "Base Set · #6/102", "$561.75", "▲ +$411.75 (+274.5%)", "gyarados"],
            ["Scyther", "Jungle · #10/64", "$205.02", "▲ +$29.17 (+16.6%)", "scyther"],
          ].map(([name, set, price, delta, image]) => (
            <div key={name} className="cardapp-art__row">
              <img className="cardapp-art__thumb" src={`/media/card-${image}.webp`} alt="" width={103} height={142} />
              <span className="cardapp-art__name">
                {name}
                <small>{set}</small>
              </span>
              <span className="cardapp-art__price">
                {price}
                <small className="cardapp-art__up">{delta}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
