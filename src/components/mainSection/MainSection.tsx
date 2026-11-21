import styles from '@/components/mainSection/MainSection.module.css'
import useChangeCard from '@/components/mainSection/MainSection.helpers'
export default function MainSection(){
    const {picture, changeCard, setChangeCard} = useChangeCard()
    return(
        <div className={styles.parentMain}>
            <div className={styles.parentCard}>  
                <img className={styles.cardPicture} src="./public/apple.png" alt="яблочный" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 1</p>
            </div>
            <div className={styles.parentCard}>
                <img className={styles.cardPicture} src="./public/biscvit.png" alt="торт" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 1</p>
            </div>
            <div className={styles.parentCard}>
                <img className={styles.cardPicture} src="./public/cherry.png" alt="торт" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 1</p>
            </div>
            <div className={styles.parentCard}>
                <img className={styles.cardPicture} src={picture} alt="торт" />
                <h2 className={styles.cardTitle}>Заголовок для карточки 1</h2>
                <p className={styles.cardText}>Карточка 1</p>
            </div>
            <div className={styles.parentButtons}>
                <button onClick={() => {
                
                        if(!changeCard){
                            setChangeCard(true)
                        }
                        else{
                            setChangeCard(false)
                        }
                }} className={styles.cardButtonChangeToLeft}>Листать</button>
                <button className={styles.cardButtonChangeToRight}>Листать</button>
                <button className={styles.cardButtonOpenModal}>предложить рецепт</button>
            </div>
        </div>
    )
}