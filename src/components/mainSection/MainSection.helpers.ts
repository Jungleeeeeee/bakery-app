import React, { useEffect, useState } from "react";
import {arrayCards} from '@/components//mainSection/MainSection.constants'

interface PropsChangeCard{
    picture: string ;
    changeCard: boolean;
    setChangeCard: React.Dispatch<React.SetStateAction<boolean>>
}
export default function useChangeCard(): PropsChangeCard{
    const [picture, setPictures] = useState<string>('./public/cherry2.png')
    const [changeCard, setChangeCard] = useState(false)

console.log(changeCard);

    useEffect(()=>{

        arrayCards.forEach((photo)=>{
            for(let i = 0; i < arrayCards.length; i++ ){
                if(i === arrayCards.indexOf(photo) && !picture?.includes(photo)){
                    setPictures(arrayCards[i])
                }
            }
        })
    }, [changeCard])

   return {picture, changeCard, setChangeCard}
}