// 演示数据 - 当WordPress站点不可用时使用
export const DEMO_POSTS = [
  {
    id: '1',
    title: 'Modern Construction Techniques for 2024',
    slug: 'modern-construction-techniques-2024',
    date: '2024-01-15T10:00:00Z',
    excerpt: 'Discover the latest construction methods and technologies that are revolutionizing the building industry. From sustainable materials to advanced automation, learn how modern techniques are making construction faster, safer, and more efficient.',
    featuredImage: {
      node: {
        sourceUrl: '/images/project-1.jpg',
        altText: 'Modern construction site with advanced equipment'
      }
    },
    author: {
      node: {
        name: 'John Smith'
      }
    },
    categories: {
      nodes: [
        { name: 'Construction Tips', slug: 'construction-tips' }
      ]
    }
  },
  {
    id: '2',
    title: 'Sustainable Building Materials: A Complete Guide',
    slug: 'sustainable-building-materials-guide',
    date: '2024-01-10T14:30:00Z',
    excerpt: 'Explore eco-friendly building materials that are not only good for the environment but also provide excellent durability and performance. Learn about bamboo, recycled steel, and other sustainable options.',
    featuredImage: {
      node: {
        sourceUrl: '/images/about.jpg',
        altText: 'Sustainable building materials showcase'
      }
    },
    author: {
      node: {
        name: 'Sarah Johnson'
      }
    },
    categories: {
      nodes: [
        { name: 'Sustainability', slug: 'sustainability' }
      ]
    }
  },
  {
    id: '3',
    title: 'Project Management Best Practices in Construction',
    slug: 'construction-project-management-best-practices',
    date: '2024-01-05T09:15:00Z',
    excerpt: 'Master the art of construction project management with proven strategies and tools. From planning and scheduling to risk management and quality control, ensure your projects are completed on time and within budget.',
    featuredImage: {
      node: {
        sourceUrl: '/images/home.jpg',
        altText: 'Construction project planning and management'
      }
    },
    author: {
      node: {
        name: 'Mike Davis'
      }
    },
    categories: {
      nodes: [
        { name: 'Project Management', slug: 'project-management' }
      ]
    }
  },
  {
    id: '4',
    title: 'Safety Protocols for Construction Sites',
    slug: 'construction-site-safety-protocols',
    date: '2023-12-28T16:45:00Z',
    excerpt: 'Safety is paramount in construction. Learn about essential safety protocols, equipment requirements, and training programs that every construction professional should know to maintain a safe working environment.',
    featuredImage: {
      node: {
        sourceUrl: '/images/project-1.jpg',
        altText: 'Construction safety equipment and protocols'
      }
    },
    author: {
      node: {
        name: 'Lisa Chen'
      }
    },
    categories: {
      nodes: [
        { name: 'Safety', slug: 'safety' }
      ]
    }
  },
  {
    id: '5',
    title: 'Cost-Effective Home Renovation Ideas',
    slug: 'cost-effective-home-renovation-ideas',
    date: '2023-12-20T11:20:00Z',
    excerpt: 'Transform your home without breaking the bank. Discover budget-friendly renovation ideas that can significantly improve your living space, from simple DIY projects to strategic upgrades that add value.',
    featuredImage: {
      node: {
        sourceUrl: '/images/about.jpg',
        altText: 'Home renovation before and after'
      }
    },
    author: {
      node: {
        name: 'David Wilson'
      }
    },
    categories: {
      nodes: [
        { name: 'Home Renovation', slug: 'home-renovation' }
      ]
    }
  },
  {
    id: '6',
    title: 'The Future of Smart Homes and Construction',
    slug: 'future-smart-homes-construction',
    date: '2023-12-15T13:00:00Z',
    excerpt: 'Explore how technology is shaping the future of construction and home design. From smart home automation to IoT integration, discover the innovations that will define the next generation of buildings.',
    featuredImage: {
      node: {
        sourceUrl: '/images/home.jpg',
        altText: 'Smart home technology integration'
      }
    },
    author: {
      node: {
        name: 'Emily Rodriguez'
      }
    },
    categories: {
      nodes: [
        { name: 'Technology', slug: 'technology' }
      ]
    }
  }
]

export const DEMO_POST = {
  id: '1',
  title: 'Modern Construction Techniques for 2024',
  slug: 'modern-construction-techniques-2024',
  date: '2024-01-15T10:00:00Z',
  content: `
    <h2>Introduction</h2>
    <p>The construction industry is experiencing a remarkable transformation driven by technological advancements, sustainability concerns, and the need for increased efficiency. As we move into 2024, several innovative construction techniques are reshaping how we build our world.</p>
    
    <h2>1. Prefabrication and Modular Construction</h2>
    <p>Prefabrication has emerged as a game-changer in modern construction. By manufacturing building components off-site in controlled environments, we can achieve:</p>
    <ul>
      <li>Faster project completion times</li>
      <li>Improved quality control</li>
      <li>Reduced waste and environmental impact</li>
      <li>Lower labor costs</li>
    </ul>
    
    <h2>2. 3D Printing in Construction</h2>
    <p>3D printing technology is revolutionizing construction by enabling the creation of complex architectural forms that were previously impossible or extremely expensive to build. This technology offers:</p>
    <ul>
      <li>Unlimited design possibilities</li>
      <li>Reduced material waste</li>
      <li>Faster construction times</li>
      <li>Cost-effective complex geometries</li>
    </ul>
    
    <h2>3. Sustainable and Green Building Materials</h2>
    <p>The push for sustainability has led to the development of innovative building materials that are both eco-friendly and high-performing:</p>
    <ul>
      <li>Cross-laminated timber (CLT) for structural applications</li>
      <li>Recycled and bio-based materials</li>
      <li>Self-healing concrete</li>
      <li>Phase-change materials for thermal regulation</li>
    </ul>
    
    <h2>4. Building Information Modeling (BIM)</h2>
    <p>BIM technology continues to evolve, providing comprehensive digital representations of building projects. Modern BIM systems offer:</p>
    <ul>
      <li>Real-time collaboration among project stakeholders</li>
      <li>Improved project visualization and planning</li>
      <li>Better cost estimation and project management</li>
      <li>Enhanced facility management capabilities</li>
    </ul>
    
    <h2>5. Robotics and Automation</h2>
    <p>Automation is becoming increasingly prevalent on construction sites, with robots handling repetitive and dangerous tasks:</p>
    <ul>
      <li>Automated bricklaying and masonry</li>
      <li>Drone-based site surveying and monitoring</li>
      <li>Autonomous heavy equipment operation</li>
      <li>Robotic welding and assembly</li>
    </ul>
    
    <h2>Conclusion</h2>
    <p>These modern construction techniques represent the future of the industry, offering opportunities to build better, faster, and more sustainably. As we continue to innovate, the construction landscape will evolve to meet the challenges of tomorrow while creating more efficient and environmentally responsible building solutions.</p>
    
    <p>The key to success lies in embracing these technologies while maintaining the human expertise and craftsmanship that have always been the foundation of quality construction.</p>
  `,
  excerpt: 'Discover the latest construction methods and technologies that are revolutionizing the building industry. From sustainable materials to advanced automation, learn how modern techniques are making construction faster, safer, and more efficient.',
  featuredImage: {
    node: {
      sourceUrl: '/images/project-1.jpg',
      altText: 'Modern construction site with advanced equipment'
    }
  },
  author: {
    node: {
      name: 'John Smith'
    }
  },
  categories: {
    nodes: [
      { name: 'Construction Tips', slug: 'construction-tips' }
    ]
  }
}

// 格式化日期的辅助函数
export function formatDemoDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
