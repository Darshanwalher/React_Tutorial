import React from 'react'
import Card from './Components/Cards'


const App = () => {

const userProfiles = [
  {
    id: 1,
    fullName: "Elena Rodriguez",
    description: "Digital nomad and landscape photographer exploring the hidden gems of South America.",
    bgImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 12400,
    postCount: 156,
    viewsCount: 45000
  },
  {
    id: 2,
    fullName: "Marcus Chen",
    description: "UI/UX Designer by day, street food enthusiast by night. Always looking for the perfect pixel.",
    bgImage: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 8900,
    postCount: 84,
    viewsCount: 32100
  },
  {
    id: 3,
    fullName: "Sarah Jenkins",
    description: "Certified yoga instructor and wellness coach. Helping you find balance in a busy world.",
    bgImage: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 25600,
    postCount: 312,
    viewsCount: 110000
  },
  {
    id: 4,
    fullName: "Julian Valez",
    description: "Automotive journalist and professional racing driver. Life is better at 7,000 RPM.",
    bgImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 18200,
    postCount: 220,
    viewsCount: 95400
  },
  {
    id: 5,
    fullName: "Noah Thompson",
    description: "Product Designer who focuses on simplicity & usability.",
    bgImage: "https://i.pinimg.com/736x/d1/31/17/d131176980e49ed361aab3c9cdeeb237.jpg",
    profileImage: "https://i.pinimg.com/1200x/69/78/19/69781905dd57ba144ab71ca4271ab294.jpg",
    likesCount: 5400,
    postCount: 65,
    viewsCount: 18900
  },
  {
    id: 6,
    fullName: "Leo Sterling",
    description: "Tech reviewer and gadget geek. Breaking down the latest in consumer electronics.",
    bgImage: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 43100,
    postCount: 540,
    viewsCount: 280000
  },
  {
    id: 7,
    fullName: "Chloe Dubois",
    description: "Pastry chef and owner of 'Le Sucre'. Sharing the art of French baking one macaron at a time.",
    bgImage: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 31200,
    postCount: 425,
    viewsCount: 154000
  },
  {
    id: 8,
    fullName: "David Miller",
    description: "Backcountry hiker and environmental advocate. Leave no trace, only footprints.",
    bgImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 15300,
    postCount: 198,
    viewsCount: 67200
  },
  {
    id: 9,
    fullName: "Isabella Rossi",
    description: "Fashion stylist and creative director based in Milan. Editorial and commercial work.",
    bgImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 52000,
    postCount: 610,
    viewsCount: 420000
  },
  {
    id: 10,
    fullName: "Dr. Kenji Sato",
    description: "Marine biologist documenting the beauty and fragility of our oceans' coral reefs.",
    bgImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    profileImage: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
    likesCount: 9700,
    postCount: 112,
    viewsCount: 53000
  }
];


 return (
    <div className="container"> {/* 🔥 Single Parent for all cards */}
      {userProfiles.map((profile, index) => (
        <Card key={index} {...profile} />
      ))}
    </div>
  )
}

export default App
