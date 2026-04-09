

import Image from 'next/image';

const AboutPage = () => {
    return (
        <div>
            
            <h2>This is About page</h2>

            <Image width="500" height="300" src="https://i.ibb.co.com/GfDp2Pww/x.jpg" alt="player"></Image>

            <Image width="500" height="300" src="https://plus.unsplash.com/premium_photo-1774271492663-a7d50adbed56" alt="egg pic"></Image>


            <Image width="500" height="300" src="/girlPic.jpg" alt="A beautiful girl"></Image>
        </div>
    );
};

export default AboutPage;