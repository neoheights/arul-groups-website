import Image from 'next/image';
import styles from './footer.module.scss';
import rubbersLogo from '../../assets/images/arul_1998.png';
import polymersLogo from '../../assets/images/arul_1997.png';
import neoHeightsLogo from '../../assets/images/neo_heights_logo.png';

const Footer = () => {
  const companies = [
    {
      name: 'Arul Rubbers',
      logo: rubbersLogo,
      description: 'We are leaders in the area of rubber lining in the country catering to a wide spectrum of industries. Our competence extends beyond rubber lining and includes fabrication of other industrial requirements such as tanks, vessels of the whole gamut of components and fittings.',
      link: 'https://arulrubbers.com/'
    },
    {
      name: 'Arul Polymers',
      logo: polymersLogo,
      description: 'We are a leading name in the manufacture of specialized rubber products catering to Aerospace, Automobile, and a host of other industries. We are committed and aim to be a full and complete supplier of specialized rubber products and bespoke tailor-made compounds to a host of customers.',
      link: 'https://arulpolymers.com/'
    },
    {
      name: 'Neo Heights',
      logo: neoHeightsLogo,
      description: 'We are a reputed company operating in the area of civil construction of projects. We have a track record of successfully executing a number of turn-key projects for various reputed companies and have established ourselves as the most trustworthy organization.',
      link: 'https://www.neoheights.com/'
    }
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.cardsGrid}>
          {companies.map((company, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.logoWrapper}>
                <Image src={company.logo} alt={`${company.name} Logo`} />
              </div>
              <p className={styles.description}>{company.description}</p>
              <a href={company.link} className={styles.button}>Visit Website</a>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.copyrightBar}>
        <p>
          {/* Designed & Maintained by <span>Softons Web Design Solution</span> */}
           {/* | */}
            Copyright @ 2022, All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
