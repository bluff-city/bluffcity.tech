import React from 'react';
import Header from '../components/header.tsx';
import Footer from '../components/footer.tsx';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Bluff City Tech Solutions</title>
                <script src="https://cdn.tailwindcss.com"></script>
            </head>
            <body class="bg-gray-50 text-gray-900">

                <Header />

                {children}

                <Footer />
            </body>
        </html>

    );
}