import Image from "next/image"

export default function Signature(){
    return(
        <a href="https://allrox.com.br" target="_blank" aria-label="Site institucional AllRox">
            <Image src="/allrox.webp" width={100} height={100} alt="Um projeto com a qualidade AllRox" className="w-[90px]"/>
        </a>
    )
}