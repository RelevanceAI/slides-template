import { motion } from 'motion/react'
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts'
import {
  Activity,
  BarChart3,
  Calendar,
  CreditCard,
  DollarSign,
  Download,
  FileText,
  Heart,
  Home,
  Laptop,
  Mail,
  MessageSquare,
  Palette,
  PieChart as PieChartIcon,
  Rocket,
  Settings,
  Star,
  TrendingUp,
  Users,
  Zap,
  Code,
  Database,
  Globe,
  Shield,
  Sparkles,
  Target,
  Trophy,
  Wifi
} from 'lucide-react'

const chartData = [
  { name: 'Jan', sales: 4000, revenue: 2400, customers: 240 },
  { name: 'Feb', sales: 3000, revenue: 1398, customers: 221 },
  { name: 'Mar', sales: 2000, revenue: 9800, customers: 229 },
  { name: 'Apr', sales: 2780, revenue: 3908, customers: 200 },
  { name: 'May', sales: 1890, revenue: 4800, customers: 218 },
  { name: 'Jun', sales: 2390, revenue: 3800, customers: 250 },
]

const areaData = [
  { name: 'Week 1', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Week 2', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Week 3', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Week 4', uv: 2780, pv: 3908, amt: 2000 },
]

const pieData = [
  { name: 'Desktop', value: 400, fill: '#3b82f6' },
  { name: 'Mobile', value: 300, fill: '#10b981' },
  { name: 'Tablet', value: 200, fill: '#f59e0b' },
  { name: 'Other', value: 100, fill: '#ef4444' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100
    }
  }
}

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <motion.div 
        className="container mx-auto px-4 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section with Framer Motion */}
        <motion.div 
          className="text-center mb-12"
          variants={itemVariants}
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <Rocket className="h-10 w-10 text-blue-600" />
            </motion.div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
              Component Showcase
            </h1>
          </motion.div>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            A comprehensive demo of shadcn/ui, Motion, Tailwind Typography, Lucide React, and Recharts
          </motion.p>
        </motion.div>

        {/* Tabs Section */}
        <motion.div variants={itemVariants}>
          <Tabs defaultValue="components" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="components" className="flex items-center gap-2">
                <Code className="h-4 w-4" />
                Components
              </TabsTrigger>
              <TabsTrigger value="charts" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Charts
              </TabsTrigger>
              <TabsTrigger value="typography" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Typography
              </TabsTrigger>
              <TabsTrigger value="animations" className="flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Animations
              </TabsTrigger>
            </TabsList>

            {/* Components Tab */}
            <TabsContent value="components" className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Total Revenue", value: "$45,231.89", change: "+20.1%", icon: DollarSign, color: "text-green-600" },
                  { title: "Subscriptions", value: "+2350", change: "+180.1%", icon: Users, color: "text-blue-600" },
                  { title: "Sales", value: "+12,234", change: "+19%", icon: CreditCard, color: "text-purple-600" },
                  { title: "Active Users", value: "573", change: "+7%", icon: Activity, color: "text-orange-600" }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card className="relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.change} from last month</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Feature Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Accordion */}
                <Card className="h-fit">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      Interactive Accordion
                    </CardTitle>
                    <CardDescription>Explore different sections with smooth animations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {[
                        { value: "design", icon: Palette, title: "Design System", content: "Our design system provides a comprehensive set of components, patterns, and guidelines to ensure consistency across all our products. Built with accessibility and performance in mind." },
                        { value: "tech", icon: Laptop, title: "Technology Stack", content: "Built with React, TypeScript, Tailwind CSS, and Vite for optimal development experience. Includes shadcn/ui for beautiful components and Motion for smooth animations." },
                        { value: "performance", icon: Zap, title: "Performance", content: "Optimized for performance with lazy loading, code splitting, and efficient bundle sizes. All animations are hardware-accelerated for smooth 60fps interactions." },
                        { value: "security", icon: Shield, title: "Security", content: "Enterprise-grade security with modern authentication, encryption at rest and in transit, and regular security audits and penetration testing." }
                      ].map((item) => (
                        <AccordionItem key={item.value} value={item.value}>
                          <AccordionTrigger className="flex items-center gap-2 text-left">
                            <item.icon className="h-4 w-4 text-blue-600" />
                            {item.title}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {item.content}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>

                {/* Icon Showcase */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      Lucide React Icons
                    </CardTitle>
                    <CardDescription>Beautiful, customizable icons from Lucide React</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-6 gap-4 mb-6">
                      {[Home, MessageSquare, Calendar, Star, Database, Globe, Wifi, Trophy, Target, Heart, Mail, Download].map((Icon, index) => (
                        <motion.div
                          key={index}
                          className="p-4 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg cursor-pointer flex items-center justify-center"
                          whileHover={{ 
                            scale: 1.1,
                            rotate: [0, -10, 10, -10, 0],
                            transition: { duration: 0.5 }
                          }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Icon className="h-6 w-6 text-blue-600" />
                        </motion.div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="default" className="flex items-center gap-2">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                      <Button variant="secondary" className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Contact
                      </Button>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Heart className="h-4 w-4" />
                        Like
                      </Button>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            Show Alert
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Action</AlertDialogTitle>
                            <AlertDialogDescription>
                              This is a demo of shadcn/ui Alert Dialog component with beautiful styling and animations.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction>Continue</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Charts Tab */}
            <TabsContent value="charts" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      Sales Overview
                    </CardTitle>
                    <CardDescription>Monthly sales and revenue comparison</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '6px'
                          }} 
                        />
                        <Legend />
                        <Bar dataKey="sales" fill="#3b82f6" name="Sales" radius={[2, 2, 0, 0]} />
                        <Bar dataKey="revenue" fill="#10b981" name="Revenue" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      Growth Trend
                    </CardTitle>
                    <CardDescription>Customer acquisition over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '6px'
                          }} 
                        />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="customers" 
                          stroke="#8b5cf6" 
                          strokeWidth={3}
                          name="Customers"
                          dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-purple-600" />
                      Weekly Performance
                    </CardTitle>
                    <CardDescription>Area chart showing weekly trends</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={areaData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))', 
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '6px'
                          }} 
                        />
                        <Area 
                          type="monotone" 
                          dataKey="uv" 
                          stackId="1" 
                          stroke="#f59e0b" 
                          fill="#fbbf24" 
                          fillOpacity={0.6}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="pv" 
                          stackId="1" 
                          stroke="#ef4444" 
                          fill="#f87171" 
                          fillOpacity={0.6}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChartIcon className="h-5 w-5 text-orange-600" />
                      Device Distribution
                    </CardTitle>
                    <CardDescription>Traffic breakdown by device type</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Typography Tab */}
            <TabsContent value="typography" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Tailwind Typography
                  </CardTitle>
                  <CardDescription>Beautiful typography with the @tailwindcss/typography plugin</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    <h1>The Evolution of Modern Web Development</h1>
                    <p className="lead">
                      In today's rapidly evolving digital landscape, the tools and frameworks we choose 
                      can make the difference between a good application and an exceptional one. The modern 
                      web development ecosystem has matured significantly, offering developers unprecedented 
                      power and flexibility.
                    </p>
                    
                    <h2>Component-Driven Architecture</h2>
                    <p>
                      The shift towards component-driven development has revolutionized how we build 
                      user interfaces. By breaking down complex UIs into smaller, reusable components, 
                      we can create more maintainable and scalable applications that stand the test of time.
                    </p>
                    
                    <blockquote>
                      <p>
                        "The best way to predict the future of web development is to build it yourself, 
                        one component at a time."
                      </p>
                    </blockquote>

                    <h3>Key Benefits of Modern Development</h3>
                    <ul>
                      <li><strong>Reusability:</strong> Write once, use everywhere across your application</li>
                      <li><strong>Consistency:</strong> Uniform design language and user experience</li>
                      <li><strong>Maintainability:</strong> Easier to update, debug, and extend functionality</li>
                      <li><strong>Collaboration:</strong> Teams can work on components independently</li>
                      <li><strong>Performance:</strong> Optimized rendering and efficient bundle sizes</li>
                    </ul>

                    <h3>Our Technology Stack</h3>
                    <ol>
                      <li><strong>React 19:</strong> For component architecture and state management</li>
                      <li><strong>TypeScript:</strong> For type safety and better developer experience</li>
                      <li><strong>Tailwind CSS:</strong> For utility-first styling and rapid prototyping</li>
                      <li><strong>Vite:</strong> For lightning-fast development and optimized builds</li>
                      <li><strong>Motion:</strong> For smooth animations and micro-interactions</li>
                    </ol>

                    <h3>Code Example</h3>
                    <pre><code>{`const AnimatedButton = ({ children, onClick, variant = 'primary' }) => {
  return (
    <motion.button
      className={\`btn btn-\${variant} px-6 py-3 rounded-lg\`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}

export default AnimatedButton`}</code></pre>

                    <h2>Performance Considerations</h2>
                    <p>
                      Modern web applications demand exceptional performance. Our stack includes 
                      built-in optimizations like code splitting, lazy loading, and efficient 
                      bundle analysis to ensure fast loading times and smooth user interactions.
                    </p>

                    <table>
                      <thead>
                        <tr>
                          <th>Metric</th>
                          <th>Target</th>
                          <th>Current</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>First Contentful Paint</td>
                          <td>&lt; 1.5s</td>
                          <td>1.2s</td>
                          <td>✅ Excellent</td>
                        </tr>
                        <tr>
                          <td>Largest Contentful Paint</td>
                          <td>&lt; 2.5s</td>
                          <td>2.1s</td>
                          <td>✅ Good</td>
                        </tr>
                        <tr>
                          <td>Cumulative Layout Shift</td>
                          <td>&lt; 0.1</td>
                          <td>0.05</td>
                          <td>✅ Excellent</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Animations Tab */}
            <TabsContent value="animations" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Motion Showcase
                  </CardTitle>
                  <CardDescription>Interactive animations and micro-interactions powered by Motion</CardDescription>
                </CardHeader>
                <CardContent className="space-y-10">
                  {/* Hover Animations */}
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Hover Effects & Micro-Interactions</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { icon: Home, color: "from-blue-400 to-blue-600" },
                        { icon: MessageSquare, color: "from-green-400 to-green-600" },
                        { icon: Calendar, color: "from-purple-400 to-purple-600" },
                        { icon: Star, color: "from-yellow-400 to-yellow-600" }
                      ].map(({ icon: Icon, color }, index) => (
                        <motion.div
                          key={index}
                          className={`p-8 bg-gradient-to-br ${color} rounded-2xl cursor-pointer shadow-lg`}
                          whileHover={{ 
                            scale: 1.1,
                            rotate: [0, -5, 5, -5, 0],
                            transition: { 
                              scale: { type: 'spring', stiffness: 300 },
                              rotate: { duration: 0.6 }
                            }
                          }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Icon className="h-8 w-8 mx-auto text-white" />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Staggered Animations */}
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Staggered Container Animation</h3>
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-3 gap-6"
                      variants={containerVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.3 }}
                    >
                      {[
                        { title: 'Lightning Fast', desc: 'Optimized for performance with 60fps animations', icon: Zap },
                        { title: 'Responsive Design', desc: 'Works seamlessly across all device sizes', icon: Globe },
                        { title: 'Accessible', desc: 'Built with accessibility and screen readers in mind', icon: Shield }
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          variants={itemVariants}
                          className="p-6 bg-white dark:bg-slate-800 rounded-xl border shadow-sm hover:shadow-md transition-shadow"
                          whileHover={{ y: -5 }}
                        >
                          <item.icon className="h-8 w-8 text-blue-600 mb-4" />
                          <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>

                  {/* Complex Animations */}
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Complex Animation Examples</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Floating Animation */}
                      <div className="text-center">
                        <h4 className="font-medium mb-4">Floating Animation</h4>
                        <motion.div
                          className="w-24 h-24 mx-auto bg-gradient-to-r from-pink-500 to-violet-500 rounded-full flex items-center justify-center"
                          animate={{ 
                            y: [0, -20, 0],
                            rotate: [0, 360]
                          }}
                          transition={{
                            y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                            rotate: { duration: 4, repeat: Infinity, ease: "linear" }
                          }}
                        >
                          <Heart className="h-8 w-8 text-white" />
                        </motion.div>
                      </div>

                      {/* Loading Spinner */}
                      <div className="text-center">
                        <h4 className="font-medium mb-4">Loading Spinner</h4>
                        <div className="flex justify-center">
                          <motion.div
                            className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Gesture Animations */}
                  <div>
                    <h3 className="text-xl font-semibold mb-6">Interactive Gestures</h3>
                    <div className="flex justify-center">
                      <motion.div
                        className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl cursor-grab active:cursor-grabbing flex items-center justify-center"
                        drag
                        dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                        dragElastic={0.1}
                        whileDrag={{ scale: 1.1, rotate: 15 }}
                        whileHover={{ scale: 1.05 }}
                        dragTransition={{ bounceStiffness: 600, bounceDamping: 10 }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                          <Sparkles className="h-12 w-12 text-white" />
                        </motion.div>
                      </motion.div>
                    </div>
                    <p className="text-center text-sm text-muted-foreground mt-4">
                      Try dragging the box above! It has elastic constraints and rotation effects.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Footer */}
        <motion.div 
          className="text-center mt-16 pt-8 border-t"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p 
            className="text-muted-foreground text-lg"
            whileHover={{ scale: 1.02 }}
          >
            Built with React 19, TypeScript, Tailwind CSS, shadcn/ui, Motion, and Recharts
          </motion.p>
          <motion.div 
            className="flex items-center justify-center gap-2 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <Code className="h-4 w-4 text-blue-600" />
            <span className="text-sm text-muted-foreground">Made with ❤️ for developers</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default About