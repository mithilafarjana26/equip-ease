
import { getApplication } from '@/lib/action/equipment';
import React from 'react';
import ApplicationsReviewTable from './_components/ApplicationsReviewTable';

const CategoryApplicant = async({params}) => {
    const {id} = await params
    const equipments=await getApplication(`categoryId=${id}`)
    console.log(equipments)
    return (
        <div>
        {equipments.length > 0 ? (
                <section className="surface-card overflow-hidden">
                    <ApplicationsReviewTable equipments={equipments} />
                </section>
            ) : (
                <section className="surface-card p-10 text-center text-sm text-white/50">
                    No applications yet for this job.
                </section>
            )}
       </div>
    );
};

export default CategoryApplicant;