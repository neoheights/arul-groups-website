import Image from 'next/image';
import styles from './header.module.scss';
import logo from '../../assets/images/arul_group_log.png';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logoSection}>
          <div className={styles.logoWrapper}>
            <Image src={logo} alt="Arul Group Logo" priority />
          </div>
        </div>
        <div className={styles.textSection}>
          <p>
            Established over four decades ago Arul Group has achieved consistent growth over the years
            and is now a leader in their respective segment of the industry in the country. Today Arul
            Group employs over 500+ dedicated employees.
          </p>
          <p>
            We have the core strength and expertise necessary to take a holistic approach to the delivery
            of our products and service to the complete satisfaction of our happy customers. People are
            our business, and we continually invest in our staff to ensure that we provide all our clients
            with the highest quality products and services.
          </p>
        </div>
      </div>
      <div className={styles.bottomBar}></div>
    </header>
  );
};

export default Header;
