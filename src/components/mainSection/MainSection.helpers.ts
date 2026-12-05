import React, { useEffect, useState } from "react";
import {arrayCards, arrayDublicate} from '@/components//mainSection/MainSection.constants'

interface PropsChangeCard{
    picture0: string;
    picture1: string;
    picture2:  string;
    picture3:  string;
    changeCard: boolean;
    setChangeCard: React.Dispatch<React.SetStateAction<boolean>>
    setIsClicked: React.Dispatch<React.SetStateAction<boolean>>
}
export default function useChangeCard(): PropsChangeCard{
    const [picture0, setPictures0] = useState< string>(arrayCards[0])
    const [picture1, setPictures1] = useState< string>(arrayCards[1])
    const [picture2, setPictures2] = useState< string>(arrayCards[2])
    const [picture3, setPictures3] = useState< string>(arrayCards[3])
    const [changeCard, setChangeCard] = useState(false)
    const [isClicked, setIsClicked] = useState(false)
   

    

    useEffect(()=>{
       if (!changeCard && !isClicked) return
        
   
           for(let i = 0; i < arrayCards.length; i++){
        
            
            
                 if(i >= 1 && arrayCards[i] === picture1){

                        if(!arrayDublicate?.includes(arrayCards[i])){

                                arrayDublicate?.push(arrayCards[i])
                                setPictures0(arrayCards[i])
                               
                                
                        }
                         
                    
                 }

                     else if(i > 1 && arrayCards[i] === picture2){

                        if(!arrayDublicate?.includes(arrayCards[i])){

                                arrayDublicate?.push(arrayCards[i])
                                setPictures1(arrayCards[i])
                               
                                
                        }
                         

                    }
                else if(i > 1 && arrayCards[i] === picture3){

                if(!arrayDublicate?.includes(arrayCards[i])){

                                arrayDublicate?.push(arrayCards[i])
                                setPictures2(arrayCards[i])
                               
                                
                        }
                         
                    }
                    else if(i > 1 && arrayCards[i] && picture1 && picture2 && picture3 ){

                            if(!arrayDublicate?.includes(arrayCards[i])){

                                arrayDublicate?.push(arrayCards[i])

                                setPictures0(picture1)
                                setPictures1(picture2)
                                setPictures2(picture3)
                                setPictures3(arrayCards[i])
                                
                                break
                        }
                        }

                }
        
         
         
    }, [changeCard])

   return {picture0, picture1, picture2, picture3, changeCard, setChangeCard, setIsClicked}
}