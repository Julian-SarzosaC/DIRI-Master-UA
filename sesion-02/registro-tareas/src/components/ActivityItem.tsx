
import type { FC } from 'react';

interface ActivityItemProps {
    name: string;
    imageName: string;
    time: string;
    description: string;
}

const ActivityItem: FC<ActivityItemProps> = ({
    name,
    imageName,
    time,
    description
}) => {
    return (
        <div className="item">

            <div className="avatar">
                <img
                    alt={name}
                    src={`${import.meta.env.BASE_URL}images/${imageName}.jpg`}
                />
            </div>

            <span className="time">
                {time}
            </span>
            <p> 
                
            
                <strong>{name + ": "} </strong> {description}
            </p>
        </div>
    );
};

export default ActivityItem;
