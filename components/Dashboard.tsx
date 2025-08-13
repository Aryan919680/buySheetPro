import React, { useState, useEffect, useCallback } from 'react';
import { getBuySheets, deleteBuySheet } from '../services/localStorageService';
import { BuySheet } from '../types';
import { PlusIcon, TrashIcon } from './icons';

interface DashboardProps {
    onNewSheet: () => void;
    onOpenSheet: (sheet: BuySheet) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNewSheet, onOpenSheet }) => {
    const [buySheets, setBuySheets] = useState<BuySheet[]>([]);
    
    const loadSheets = useCallback(() => {
        const sheets = getBuySheets().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setBuySheets(sheets);
    }, []);

    useEffect(() => {
        loadSheets();
    }, [loadSheets]);
    
    const handleDelete = (id: string) => {
        if(window.confirm('Are you sure you want to delete this buysheet? This action cannot be undone.')) {
            deleteBuySheet(id);
            loadSheets(); // Refresh the list
        }
    }

    return (
        <div className="mt-8">
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-3xl font-bold text-gray-800 dark:text-white">My BuySheets</h2>
                <button
                    onClick={onNewSheet}
                    className="flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-200"
                >
                    <PlusIcon className="w-5 h-5 mr-2" />
                    Create New
                </button>
            </div>
            
            {buySheets.length > 0 ? (
                <div className="space-y-4">
                    {buySheets.map(sheet => (
                        <div key={sheet.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-lg text-gray-900 dark:text-white cursor-pointer hover:text-blue-600" onClick={() => onOpenSheet(sheet)}>
                                    {sheet.name}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Created on {new Date(sheet.createdAt).toLocaleDateString()} - {sheet.products.length} product(s)
                                </p>
                            </div>
                            <button 
                                onClick={() => handleDelete(sheet.id)}
                                className="p-2 text-gray-500 hover:text-red-500 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                                aria-label="Delete Buysheet"
                            >
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="text-center py-16 px-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200">No BuySheets Found</h3>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">Click "Create New" to start your first buysheet.</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
