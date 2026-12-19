import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // nodemailer использует Node.js net/tls и не должен попадать в бандл.
  serverExternalPackages: ["nodemailer"],
};

export default nextConfig;
