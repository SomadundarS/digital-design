import { AnimateButton } from "@/app/common/components/AnimateButton";

export const DEFAULT_CARD_DATA = {
  titleLines: ['EXPERIENCE', 'PASS'],
  originalPrice: '$149',
  price: '$129',
  features: [
    'Access to all talks',
    'Access to installations',
    'Access to exhibition area',
    'Access to networking party',
  ],
  buttonLabel: 'Get Tickets',
  disclaimer: 'Valid until June 16th or offer Sold Out',
};

export const TicketCard = ({
  titleLines = DEFAULT_CARD_DATA.titleLines,
  originalPrice = DEFAULT_CARD_DATA.originalPrice,
  price = DEFAULT_CARD_DATA.price,
  features = DEFAULT_CARD_DATA.features,
  buttonLabel = DEFAULT_CARD_DATA.buttonLabel,
  disclaimer = DEFAULT_CARD_DATA.disclaimer,
}) => {
  return (
    <div className="w-full flex flex-col h-full bg-[#eeedef] rounded-[10px] p-4">
      <div className="flex flex-col h-35 border-b-2 border-b-[#201a39]/40 justify-between">
        <div className="text leading-[0.9] uppercase text-[#201a39] text-sm font-semibold tracking-[-.015em] text-[2rem]">
          {titleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </div>
        <div className="flex justify-end w-full pb-5">
          <div className="flex items-end gap-3">
            <div className="text-[#a7a5ad] text-base font-medium line-through">{originalPrice}</div>
            <div className="uppercase font-semibold tracking-[-.015em] text-3xl">{price}</div>
          </div>
        </div>
      </div>
      <ul className="flex flex-col gap-1 pt-5 h-60">
        {features.map((item, i) => (
          <li key={i} className="text-sm leading-[1.2] list-disc ml-5 font-mono uppercase text-[#201a39]">
            {item}
          </li>
        ))}
      </ul>
      <div>
        <AnimateButton className="w-full justify-between! text-xs! py-3.5 gap-3">
          {buttonLabel}
        </AnimateButton>
      </div>
      <div className="text-[#201a39] text-center text-xs font-medium pt-5">
        {disclaimer}
      </div>
    </div>
  );
};