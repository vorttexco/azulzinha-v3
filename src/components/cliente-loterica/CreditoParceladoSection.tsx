const rates = [
  { installments: "2x", rate: "6,36%" },
  { installments: "3x", rate: "7,56%" },
  { installments: "4x", rate: "8,76%" },
  { installments: "5x", rate: "9,96%" },
  { installments: "6x", rate: "11,16%" },
  { installments: "7x", rate: "12,65%" },
  { installments: "8x", rate: "13,85%" },
  { installments: "9x", rate: "15,05%" },
  { installments: "10x", rate: "16,25%" },
  { installments: "11x", rate: "17,45%" },
  { installments: "12x", rate: "18,65%" },
];

function RateTable({ rows }: { rows: { installments: string; rate: string }[] }) {
  return (
    <div className="overflow-hidden rounded-[12px] border border-[#F1F1F1] bg-white shadow-[0px_4px_10px_0px_rgba(0,0,0,0.08)]">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-azul text-white">
            <th scope="col" className="px-6 py-4 text-left text-[16px] font-normal leading-[1.4] lg:text-[18px]">
              Parcelamento
            </th>
            <th scope="col" className="px-6 py-4 text-left text-[16px] font-normal leading-[1.4] lg:text-[18px]">
              Taxa ao portador
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.installments} className={index % 2 === 0 ? "bg-white" : "bg-cinza-claro"}>
              <th scope="row" className="px-6 py-3.5 text-left text-[16px] font-normal leading-[1.4] text-azul lg:text-[18px]">
                {row.installments}
              </th>
              <td className="px-6 py-3.5 text-[16px] leading-[1.4] text-black lg:text-[18px]">{row.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CreditoParceladoSection() {
  return (
    <section id="credito-parcelado" aria-labelledby="credito-parcelado-titulo" className="bg-cinza-claro">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-8 px-7.5 py-14 lg:gap-10 lg:px-25 lg:py-20">
        <div className="flex max-w-[820px] flex-col items-center gap-4 text-center">
          <h2 id="credito-parcelado-titulo" className="section-title text-azul text-center">
            Crédito Parcelado no Serviço de Conveniência da azulzinha
          </h2>
          <p className="text-[16px] leading-[1.4] text-black lg:text-[18px]">
            Parcele pagamentos nas lotéricas em até 12x no cartão de crédito pelo TFL. Os pagamentos elegíveis* feitos nas lotéricas podem ser parcelados pela azulzinha, com praticidade e segurança.
          </p>
          <p className="text-[16px] leading-[1.4] text-black lg:text-[18px]">
            No Crédito Parcelado, a taxa do Serviço de Conveniência é cobrada do portador do cartão e varia conforme o número de parcelas escolhido:
          </p>
        </div>

        <div className="flex w-full max-w-[820px] flex-col items-center gap-4">
          <div className="w-full max-w-[560px]">
            <RateTable rows={rates} />
          </div>
          <p className="text-center text-[12px] leading-[1.5] text-[#666666] lg:text-[14px]">
            * O parcelamento não se aplica a jogos nem ao pagamento de fatura de cartão de crédito.
          </p>
        </div>
      </div>
    </section>
  );
}
