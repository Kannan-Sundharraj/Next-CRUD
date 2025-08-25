import Image from "next/image";
import styles from "../styles/Home.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.home}>
      <h1 >Welcome to Online Shoppee</h1>
      <div className={styles.navbar}>
        <Link className="button" href="/about"><button>About</button></Link>
        <Link className="button" href="/request"><button>Request Products</button></Link>
      </div>

      <div>
        <h2 className={styles.productText}><ins>Featured Products</ins></h2>
        <div className={styles.products}>
          <div className={styles.card}>
            <h3 className={styles.product1}>Product 1</h3>
            <img src="product1.jpg"/>
            <p>Product description: Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          </div>

          <div className={styles.card}>
            <h3 className={styles.product2}>Product 2</h3>
            <img src="product2.jpg"/>
            <p>Product description: Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          </div>

          <div className={styles.card}>
            <h3 className={styles.product3}>Product 3</h3>
            <img src="product3.jpg" height="150px"/>
            <p>Product description: Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
          </div>
        </div>
        
      </div>
    </div>
    
  );
}
