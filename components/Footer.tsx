import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white py-6 border-t border-slate-200">
            <div className="container mx-auto px-6 text-center text-slate-500">
                <p>&copy; {new Date().getFullYear()} 孵大股份有限公司. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;