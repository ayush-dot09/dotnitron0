import Link from 'next/link';

const BrandSectionTwo = ({ description1, description2, linkUrl, linkText }) => {
    return (
        <section className='bg-white text-black py-8'>
            <div className="container px-6 mx-auto">
                <div className="flex flex-col lg:w-2/3 space-y-5 mx-auto head-txt accent-li-badge">
                    <div className="lg:p-4 text-base pb-4 combo-1">
                        <p>
                            {description1}{' '}
                            <Link href={linkUrl} legacyBehavior>
                                <a>{linkText}</a>
                            </Link>{' '}
                        </p>
                        <p>
                            {description2}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandSectionTwo;
