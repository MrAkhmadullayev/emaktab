/** @type {import('next').NextConfig} */
const nextConfig = {
	reactCompiler: true,
	compress: true,
	poweredByHeader: false,
	experimental: {
		optimizePackageImports: ['lucide-react', 'radix-ui', 'framer-motion'],
	},
}

export default nextConfig
