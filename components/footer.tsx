"use client"

import { Github, Linkedin, Mail, Users } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full bg-gray-900 py-8 px-4 mt-12">
      <div className="container mx-auto flex flex-col items-center justify-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Contact Me</h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8">
          <Link
            href="https://github.com/Guptsonu22"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <Github className="h-5 w-5 sm:h-6 sm:w-6" />
            <span>GitHub</span>
          </Link>

          <Link
            href="https://www.linkedin.com/in/sonu-kumar-443803231/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
            <span>LinkedIn</span>
          </Link>

          <Link
            href="mailto:sonugupta4110932@gmail.com"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
            <span>Email</span>
          </Link>
        </div>

        <div className="flex items-center justify-center mb-8">
          <div className="border-t border-gray-700 w-16 sm:w-24 mr-4"></div>
          <span className="text-gray-400">Contributors</span>
          <div className="border-t border-gray-700 w-16 sm:w-24 ml-4"></div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8">
          <Link
            href="https://www.linkedin.com/in/shridhar-singh-/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          >
            <Users className="h-5 w-5 sm:h-6 sm:w-6" />
            <span>Shridhar Singh</span>
          </Link>
        </div>

        <div className="text-center">
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Sonu Kumar</h3>
          <p className="text-gray-400 text-sm">@2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

