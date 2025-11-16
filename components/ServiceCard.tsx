import React from 'react';

interface ServiceCardProps {
    title: string;
    description: string;
    url: string;
    ctaText: string;
    logoUrl?: string;
    isFeatured?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, url, ctaText, logoUrl, isFeatured }) => {
    const cardPadding = isFeatured ? 'p-8 md:p-10' : 'p-8';
    const titleSize = isFeatured ? 'text-2xl' : 'text-xl';
    const descriptionSize = isFeatured ? 'text-lg' : '';

    return (
        <a 
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white h-full rounded-xl shadow-md border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
        >
            <div className={`flex flex-col h-full ${cardPadding}`}>
                {logoUrl && (
                    <div className="mb-5 h-10 flex items-center">
                        <img src={logoUrl} alt={`${title} Logo`} className="max-h-full max-w-[150px] w-auto" />
                    </div>
                )}
                <h3 className={`${titleSize} font-bold text-slate-900 group-hover:text-[#64c3ce] transition-colors`}>{title}</h3>
                <p className={`mt-2 text-slate-600 flex-grow ${descriptionSize}`}>{description}</p>
                <div className="mt-6 text-[#64c3ce] font-semibold flex items-center">
                    {ctaText}
                    <svg aria-hidden="true" className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
            </div>
        </a>
    );
};

export default ServiceCard;