import React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './_components/AppSidebar';
import { SidebarTrigger } from '@/components/ui/sidebar';

const Provider = ({children, ...props}) => {
  return (
    <NextThemesProvider {...props}
    attribute="class"
    defaultTheme='dark'
    enableSystem
    disableTransitionOnChange>
    <SidebarProvider>
        <AppSidebar />
        <SidebarTrigger />
        <div>{children}</div>
    </SidebarProvider>    
        
    </NextThemesProvider>
  )
}

export default Provider;