export default function Header() {
    return (
        <header class="bg-white shadow">
            <div
                class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center"
            >
                <h1 class="text-2xl font-bold text-indigo-600">
                    Bluff City Tech Solutions
                </h1>
                <nav class="space-x-4">
                    <a href="#services" class="text-gray-700 hover:text-indigo-600"
                    >Services</a
                    >
                    <a href="#about" class="text-gray-700 hover:text-indigo-600">About</a>
                    <a href="#contact" class="text-gray-700 hover:text-indigo-600"
                    >Contact</a
                    >
                </nav>
            </div>
        </header>
    )
}