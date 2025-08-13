import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white dark:bg-gray-800 shadow-md">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <h1 className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">BuySheet Pro</h1>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
