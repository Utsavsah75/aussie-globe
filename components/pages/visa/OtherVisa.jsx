import { ArrowRightIcon } from '@heroicons/react/24/outline'
import React from 'react'

export const OtherVisa = () => {
    return (
        <div>
            <p className="font-bold text-blue text-lg py-4">
                Other Visa Options
            </p>

            <div className="border-b border-gray-200 py-2">
                <p className="text-blue font-bold">Partner Visa</p>
                <div className="flex items-center justify-between gap-6">
                    <span className="text-gray">
                        Includes subclass 820/801 (onshore) & 309/100 (offshore).
                    </span>
                    <span className="text-red flex items-center hover:underline cursor-pointer gap-1 whitespace-nowrap text-xs">
                        Learn More <ArrowRightIcon className="w-3 h-3" />
                    </span>
                </div>
            </div>
            <div className="border-b border-gray-200 py-2">
                <p className="text-blue font-bold">Parent Visa</p>
                <div className="flex items-center justify-between gap-6">
                    <span className="text-gray">
                        Includes subclass 103 for offshore parent applicants.
                    </span>
                    <span className="text-red flex items-center hover:underline cursor-pointer gap-1 whitespace-nowrap text-xs">
                        Learn More <ArrowRightIcon className="w-3 h-3" />
                    </span>
                </div>
            </div>
            <div className="border-b border-gray-200 py-2">
                <p className="text-blue font-bold">Student Visa</p>
                <div className="flex items-center justify-between gap-6">
                    <span className="text-gray">
                        Includes Subclass 500 for international students.
                    </span>
                    <span className="text-red flex items-center hover:underline cursor-pointer gap-1 whitespace-nowrap text-xs">
                        Learn More <ArrowRightIcon className="w-3 h-3" />
                    </span>
                </div>
            </div>
            <div className="border-b border-gray-200 py-2">
                <p className="text-blue font-bold">Visitor Visa</p>
                <div className="flex items-center justify-between gap-6">
                    <span className="text-gray">
                        Includes subclass 600 for short-term visits and tourism.
                    </span>
                    <span className="text-red flex items-center hover:underline cursor-pointer gap-1 whitespace-nowrap text-xs">
                        Learn More <ArrowRightIcon className="w-3 h-3" />
                    </span>
                </div>
            </div>
            <div className="border-b border-gray-200 py-2">
                <p className="text-blue font-bold">Refugees Visa</p>
                <div className="flex items-center justify-between gap-6">
                    <span className="text-gray">
                        Subclass 200–204 for refugees and humanitarian entrants
                    </span>
                    <span className="text-red flex items-center hover:underline cursor-pointer gap-1 whitespace-nowrap text-xs">
                        Learn More <ArrowRightIcon className="w-3 h-3" />
                    </span>
                </div>
            </div>
            <div className="border-b border-gray-200 py-2">
                <p className="text-blue font-bold">Employer Sponsorship Visa</p>
                <div className="flex items-center justify-between gap-6">
                    <span className="text-gray">
                        Includes Subclass 494, 482 & 186 for employer-sponsored skilled work.
                    </span>
                    <span className="text-red flex items-center hover:underline cursor-pointer gap-1 whitespace-nowrap text-xs">
                        Learn More <ArrowRightIcon className="w-3 h-3" />
                    </span>
                </div>
            </div>
        </div>
    )
}
