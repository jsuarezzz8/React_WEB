"use client";

/* eslint-disable @next/next/no-img-element */
import React from "react";


interface Author {
    id: number;
    name: string;
    birthDate: string;
    description: string;
    image: string;
}

export default function Author() {

    const [authors, setAuthors] = React.useState<Author[]>([]);

    React.useEffect(() => {
        fetch("http://127.0.0.1:8080/api/authors")
            .then((response) => response.json())
            .then((data) => setAuthors(data))
            .catch((error) => console.error("Error fetching authors:", error));
    }, []);
    return (
        <div className="grid grid-cols-6 md:grid-cols-2 lg:grid-cols-4 sm:grid-cols-1 gap-4 p-4">
            {authors.map((author) => (
                <div key={author.id} className="border rounded-lg shadow-lg overflow-hidden max-w-sm">
                    <img src={author.image} alt={author.name} className="w-full h-120 object-cover" />
                    <div className="p-4">
                        <h2 className="text-2xl font-bold mb-2">{author.name}</h2>
                        <p className="text-gray-600">Born: {author.birthDate}</p>
                        <p className="mt-2">{author.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

