import Image from "next/image"

export default function SustainabilityStamp() {
    return (
        <div>
            <Image
                src="/selo-sustentabilidade-thelproject.svg"
                alt="Este selo certifica a estrutura tecnológica do site como de baixo impacto ambiental."
                width={200}
                height={48}
                className="mx-auto opacity-50 py-4 lg:py-2"
            />
        </div>
    )
}
