import { CircleDollar } from "@gravity-ui/icons";
import { Card, Link } from "@heroui/react";
export default function TaskCard({ item }) {
    const { title, description, status } = item
    return (
        <div><Card className="w-[400px]">
            <CircleDollar aria-label="Dollar sign icon" className="text-primary size-6" role="img" />
            <Card.Header>
                <Card.Title>{title}</Card.Title>
                <Card.Description>
                    {description}
                </Card.Description>
            </Card.Header>
            <h2>{status}</h2>
        </Card></div>
    )
}
