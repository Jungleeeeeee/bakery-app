import styles from '@/components/mainSection/MainSection.module.css'
import useChangeCard from '@/components/mainSection/MainSection.helpers'
export default function MainSection(){
    const { picture0, picture1, picture2, picture3, changeCard, setChangeCard, setIsClicked} = useChangeCard()
    return(
        <div className={styles.parentMain}>
            <div className={styles.parentCard}>  
                <img className={styles.cardPicture} src={picture0} alt="выпечка" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 1</p>
            </div>
            <div className={styles.parentCard}>
                <img className={styles.cardPicture} src={picture1} alt="выпечка" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 2</p>
            </div>
            <div className={styles.parentCard}>
                <img className={styles.cardPicture} src={picture2} alt="выпечка" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 3</p>
            </div>
            <div className={styles.parentCard}>
                <img className={styles.cardPicture} src={picture3} alt="выпечка" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 4</p>
            </div>
            <div className={styles.parentButtons}>
                <button onClick={() => {
                         setIsClicked(true)
                        if(!changeCard){
                            setChangeCard(true)
                            
                        }
                        else{
                            setChangeCard(false)
                        }
                }} className={styles.cardButtonChangeToLeft}>Листать вправо</button>
                <button className={styles.cardButtonChangeToRight}>Листать</button>
                <button className={styles.cardButtonOpenModal}>предложить рецепт</button>
            </div>
        </div>
    )
}