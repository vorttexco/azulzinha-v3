"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import CategorizedLayout from "@/components/shared/CategorizedLayout";
import { asset } from "@/lib/assets";

function appLogo(filename: string) {
  return asset(`/images/azulzinha-smart/logo/${filename}`);
}

export const APP_CATEGORIES = [
  "Atacado",
  "Auto Elétricas, Auto Peças e Mecânicas",
  "Bar",
  "Comércio",
  "Delivery",
  "Direito",
  "Distribuidora de Gás de Cozinha",
  "Distribuidores de Produtos",
  "Estacionamentos",
  "Eventos, Feiras e Shows",
  "Ferragem",
  "Fidelidade e Convênios",
  "Food Service e Food Truck",
  "Gestão de Pedidos",
  "Gestão Empresarial",
  "Hotéis",
  "Indústrias",
  "Ingressos",
  "Lanchonetes e Restaurantes",
  "Lojas de Confecção, Calçados e Vestuário",
  "Lojas de Conveniência",
  "Materiais de Construção",
  "Padarias",
  "Pedágio",
  "Postos de Combustível",
  "Religioso",
  "Salão de Beleza",
  "Saúde",
  "Serviços",
  "Sorveterias",
  "Supermercados",
  "Transporte",
  "Varejo em Geral",
  "Venda de Seguros",
] as const;

export type AppCategory = (typeof APP_CATEGORIES)[number];

const ALL_CATEGORY_LABEL = "Todos os apps";

export interface CardContactLink {
  label: string;
  href: string;
}

export interface CardItem {
  logo?: string;
  title: string;
  description: string;
  link?: string;
  category: string[];
  phones?: CardContactLink[];
  emails?: string[];
  websites?: CardContactLink[];
}

interface CategorizedCardsSectionProps {
  data: CardItem[];
  categories?: readonly string[];
  title?: string;
  subtitle?: string;
  searchPlaceholder?: string;
}

function normalizeSearch(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function AppCard({ item }: { item: CardItem }) {
  const [expanded, setExpanded] = useState(false);

  const parseDescription = (desc: string) => {
    const lines = desc.split("\n");
    const mainLines: string[] = [];
    const contactInfo: { type: "telefone" | "email"; label: string; values: string[] }[] = [];

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("Telefone:")) {
        const value = trimmed.replace("Telefone:", "").trim();
        if (value) {
          const existing = contactInfo.find((c) => c.type === "telefone");
          if (existing) {
            existing.values.push(value);
          } else {
            contactInfo.push({ type: "telefone", label: "Telefone:", values: [value] });
          }
        }
      } else if (trimmed.startsWith("Email:")) {
        const value = trimmed.replace("Email:", "").trim();
        if (value) {
          const existing = contactInfo.find((c) => c.type === "email");
          if (existing) {
            existing.values.push(value);
          } else {
            contactInfo.push({ type: "email", label: "Email:", values: [value] });
          }
        }
      } else if (trimmed && !trimmed.startsWith("*")) {
        mainLines.push(trimmed);
      }
    }

    return { main: mainLines.join("\n"), contactInfo };
  };

  const structuredContacts = [
    ...(item.phones?.length
      ? [{ type: "telefone" as const, label: "Telefone:", values: item.phones }]
      : []),
    ...(item.emails?.length
      ? [
          {
            type: "email" as const,
            label: "Email:",
            values: item.emails.map((email) => ({ label: email, href: `mailto:${email}` })),
          },
        ]
      : []),
    ...(item.websites?.length
      ? [{ type: "site" as const, label: "Site:", values: item.websites }]
      : []),
  ];
  const parsed = parseDescription(item.description);
  const main = parsed.main;
  const contactInfo =
    structuredContacts.length > 0
      ? structuredContacts
      : parsed.contactInfo.map((info) => ({
          ...info,
          values: info.values.map((value) => ({
            label: value,
            href: info.type === "telefone" ? `tel:${value.replace(/\D/g, "")}` : `mailto:${value}`,
          })),
        }));

  return (
    <div className="relative rounded-xl border border-[#F1F1F1] shadow-[0px_4px_10px_0px_#00000014] bg-white p-6 flex flex-col">
      <button
        onClick={() => setExpanded(!expanded)}
        className="absolute top-4 right-4 shrink-0 w-6 h-6 rounded-full flex items-center justify-center bg-azul hover:bg-azul/90 transition-colors"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          {expanded ? (
            <rect x="0" y="5" width="12" height="2" rx="1" fill="white" />
          ) : (
            <>
              <rect x="0" y="5" width="12" height="2" rx="1" fill="white" />
              <rect x="5" y="0" width="2" height="12" rx="1" fill="white" />
            </>
          )}
        </svg>
      </button>
      {item.logo && (
        <div className="h-16 flex items-center mb-4">
          <Image
            src={appLogo(item.logo)}
            alt={item.title}
            width={120}
            height={64}
            className="object-contain max-h-16"
          />
        </div>
      )}
      <h4 className="text-gray-800 text-[18px] font-normal leading-[140%] mb-2">{item.title}</h4>
      {main && (
        <p
          className={`text-gray-600 text-[14px] font-normal leading-[140%] whitespace-pre-line ${expanded ? "" : "line-clamp-5"}`}
        >
          {main}
        </p>
      )}

      {expanded && contactInfo.length > 0 && (
        <div className="mt-4 pt-4 border-t border-[#F1F1F1] space-y-3">
          {contactInfo.map((info) => (
            <div key={info.label}>
              <p className="text-gray-600 text-[13px] font-normal mb-1">{info.label}</p>
              <div className="space-y-1">
                {info.values.map((value, valueIndex) => (
                  <a
                    key={`${value.href}-${valueIndex}`}
                    href={value.href}
                    target={info.type === "site" ? "_blank" : undefined}
                    rel={info.type === "site" ? "noopener noreferrer" : undefined}
                    className="text-laranja text-[14px] font-normal hover:underline block"
                  >
                    {value.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CardGrid({ items }: { items: CardItem[] }) {
  if (items.length === 0) {
    return <p className="text-gray-500 text-[14px]">Nenhum app encontrado.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item, i) => (
        <AppCard key={i} item={item} />
      ))}
    </div>
  );
}

export default function CategorizedCardsSection({
  data,
  categories = APP_CATEGORIES,
  title = "",
  subtitle,
  searchPlaceholder,
}: CategorizedCardsSectionProps) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const sidebarCategories = useMemo(
    () => [{ label: ALL_CATEGORY_LABEL }, ...categories.map((label) => ({ label }))],
    [categories]
  );

  const isSearching = search.trim().length > 0;
  const selectedCategory = activeCategory === 0 ? null : categories[activeCategory - 1];

  const filteredItems = useMemo(() => {
    const term = normalizeSearch(search.trim());

    const items = data.filter((item) => {
      if (term) return normalizeSearch(item.title).includes(term);
      if (selectedCategory && !item.category.includes(selectedCategory)) return false;
      return true;
    });

    return [...items].sort((a, b) =>
      sortOrder === "asc"
        ? a.title.toLowerCase().localeCompare(b.title.toLowerCase(), "pt")
        : b.title.toLowerCase().localeCompare(a.title.toLowerCase(), "pt")
    );
  }, [data, selectedCategory, search, sortOrder]);

  const heading = isSearching
    ? `Resultados para "${search}"`
    : (sidebarCategories[activeCategory]?.label ?? ALL_CATEGORY_LABEL);

  return (
    <CategorizedLayout
      title={title}
      subtitle={subtitle}
      searchPlaceholder={searchPlaceholder}
      search={search}
      onSearchChange={setSearch}
      categories={sidebarCategories}
      activeIndex={activeCategory}
      onSelectCategory={setActiveCategory}
      heading={heading}
      headingAction={
        <div className="flex items-center gap-2 text-gray-500 text-[14px]">
          <span>Ordenar por:</span>
          <button
            onClick={() => setSortOrder("asc")}
            className={`font-semibold ${sortOrder === "asc" ? "text-azul" : "text-gray-400"}`}
          >
            A↑Z
          </button>
          <button
            onClick={() => setSortOrder("desc")}
            className={`font-semibold ${sortOrder === "desc" ? "text-azul" : "text-gray-400"}`}
          >
            Z↓A
          </button>
        </div>
      }
    >
      {isSearching && filteredItems.length === 0 ? (
        <p className="text-gray-500 text-[14px]">Nenhum resultado encontrado.</p>
      ) : (
        <CardGrid items={filteredItems} />
      )}
    </CategorizedLayout>
  );
}
