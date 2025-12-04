import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Users, UserPlus, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MOCK_COMMUNITIES = [
  { id: '1', name: 'River Cleanup Warriors', cause: 'River Conservation', description: 'Dedicated to cleaning and protecting local rivers from pollution', member_count: 1250, logo: '🌊' },
  { id: '2', name: 'Green Earth Alliance', cause: 'Environmental Protection', description: 'Working towards a sustainable and pollution-free environment', member_count: 2340, logo: '🌍' },
  { id: '3', name: 'Ocean Guardians', cause: 'Marine Conservation', description: 'Protecting marine life and coastal ecosystems', member_count: 1890, logo: '🐋' },
  { id: '4', name: 'Plastic Free Future', cause: 'Waste Reduction', description: 'Eliminating single-use plastics from our communities', member_count: 3120, logo: '♻️' },
  { id: '5', name: 'Clean Water Initiative', cause: 'Water Quality', description: 'Ensuring access to clean and safe drinking water', member_count: 1560, logo: '💧' },
  { id: '6', name: 'Forest Protectors', cause: 'Reforestation', description: 'Planting trees and protecting forest ecosystems', member_count: 2780, logo: '🌲' },
  { id: '7', name: 'Wildlife Rescue Team', cause: 'Animal Welfare', description: 'Rescuing and rehabilitating wildlife affected by pollution', member_count: 980, logo: '🦅' },
  { id: '8', name: 'Zero Waste Champions', cause: 'Waste Management', description: 'Promoting zero waste lifestyle and circular economy', member_count: 1670, logo: '🗑️' },
  { id: '9', name: 'Air Quality Monitors', cause: 'Air Pollution', description: 'Monitoring and improving air quality in urban areas', member_count: 1340, logo: '🌫️' },
  { id: '10', name: 'Sustainable Living Hub', cause: 'Sustainability', description: 'Teaching sustainable practices for everyday life', member_count: 2450, logo: '🌱' },
  { id: '11', name: 'Beach Cleanup Crew', cause: 'Coastal Conservation', description: 'Regular beach cleanup drives and coastal protection', member_count: 1120, logo: '🏖️' },
  { id: '12', name: 'Eco Warriors', cause: 'General Environment', description: 'Fighting for environmental justice and protection', member_count: 2890, logo: '⚔️' },
  { id: '13', name: 'Green Schools Network', cause: 'Education', description: 'Environmental education in schools and colleges', member_count: 1780, logo: '🎓' },
  { id: '14', name: 'Solar Energy Advocates', cause: 'Renewable Energy', description: 'Promoting solar and renewable energy adoption', member_count: 1450, logo: '☀️' },
  { id: '15', name: 'Wetland Protectors', cause: 'Wetland Conservation', description: 'Preserving and restoring wetland ecosystems', member_count: 890, logo: '🦆' },
  { id: '16', name: 'Urban Gardeners', cause: 'Urban Farming', description: 'Creating green spaces in urban environments', member_count: 1590, logo: '🌻' },
  { id: '17', name: 'Climate Action Now', cause: 'Climate Change', description: 'Taking action against climate change impacts', member_count: 3450, logo: '🌡️' },
  { id: '18', name: 'Recycling Heroes', cause: 'Recycling', description: 'Promoting and facilitating recycling programs', member_count: 2120, logo: '♻️' },
  { id: '19', name: 'Lake Restoration Team', cause: 'Lake Conservation', description: 'Restoring polluted lakes to their natural state', member_count: 1230, logo: '🏞️' },
  { id: '20', name: 'Biodiversity Defenders', cause: 'Biodiversity', description: 'Protecting endangered species and habitats', member_count: 1670, logo: '🦋' },
  { id: '21', name: 'Compost Community', cause: 'Organic Waste', description: 'Converting organic waste into valuable compost', member_count: 980, logo: '🍂' },
  { id: '22', name: 'Green Transport Alliance', cause: 'Sustainable Transport', description: 'Promoting cycling, walking, and public transport', member_count: 1890, logo: '🚲' },
  { id: '23', name: 'Water Warriors', cause: 'Water Conservation', description: 'Conserving water resources and preventing wastage', member_count: 2340, logo: '💦' },
  { id: '24', name: 'Pollution Fighters', cause: 'Pollution Control', description: 'Fighting all forms of environmental pollution', member_count: 2780, logo: '🛡️' },
  { id: '25', name: 'Nature Photographers', cause: 'Awareness', description: 'Documenting environmental issues through photography', member_count: 1450, logo: '📷' },
  { id: '26', name: 'Eco Bloggers Network', cause: 'Digital Advocacy', description: 'Spreading environmental awareness online', member_count: 1890, logo: '💻' },
  { id: '27', name: 'Green Business Forum', cause: 'Corporate Sustainability', description: 'Helping businesses adopt sustainable practices', member_count: 1120, logo: '🏢' },
  { id: '28', name: 'Youth Climate Leaders', cause: 'Youth Activism', description: 'Empowering young people for climate action', member_count: 2560, logo: '👥' },
  { id: '29', name: 'Mangrove Planters', cause: 'Coastal Ecosystems', description: 'Planting and protecting mangrove forests', member_count: 890, logo: '🌴' },
  { id: '30', name: 'Clean City Initiative', cause: 'Urban Cleanliness', description: 'Keeping cities clean and pollution-free', member_count: 3120, logo: '🏙️' },
  { id: '31', name: 'Eco Volunteers', cause: 'Volunteering', description: 'Connecting volunteers with environmental projects', member_count: 2450, logo: '🤝' },
  { id: '32', name: 'Green Tech Innovators', cause: 'Technology', description: 'Developing tech solutions for environmental problems', member_count: 1670, logo: '💡' },
  { id: '33', name: 'River Monitoring Squad', cause: 'Water Quality Testing', description: 'Regular monitoring of river water quality', member_count: 1230, logo: '🔬' },
  { id: '34', name: 'Sustainable Fashion', cause: 'Ethical Fashion', description: 'Promoting eco-friendly and ethical fashion', member_count: 1890, logo: '👗' },
  { id: '35', name: 'Food Waste Fighters', cause: 'Food Waste', description: 'Reducing food waste and hunger simultaneously', member_count: 2120, logo: '🍽️' },
  { id: '36', name: 'Green Architects', cause: 'Sustainable Building', description: 'Designing eco-friendly buildings and spaces', member_count: 1450, logo: '🏗️' },
  { id: '37', name: 'Eco Tourism Guides', cause: 'Responsible Tourism', description: 'Promoting sustainable and responsible tourism', member_count: 1340, logo: '🗺️' },
  { id: '38', name: 'Seed Savers Network', cause: 'Agricultural Biodiversity', description: 'Preserving heirloom seeds and plant varieties', member_count: 980, logo: '🌾' },
  { id: '39', name: 'Green Investors Club', cause: 'Sustainable Finance', description: 'Investing in environmentally responsible companies', member_count: 1560, logo: '💰' },
  { id: '40', name: 'Eco Artists Collective', cause: 'Environmental Art', description: 'Creating art from recycled materials', member_count: 1120, logo: '🎨' },
  { id: '41', name: 'Carbon Offset Team', cause: 'Carbon Neutrality', description: 'Helping individuals and businesses offset carbon', member_count: 1780, logo: '🌫️' },
  { id: '42', name: 'Green Chefs Alliance', cause: 'Sustainable Food', description: 'Promoting local, organic, and sustainable food', member_count: 1450, logo: '👨‍🍳' },
  { id: '43', name: 'Eco Lawyers Network', cause: 'Environmental Law', description: 'Legal support for environmental protection', member_count: 890, logo: '⚖️' },
  { id: '44', name: 'Green Media Makers', cause: 'Environmental Journalism', description: 'Reporting on environmental issues and solutions', member_count: 1670, logo: '📰' },
  { id: '45', name: 'Permaculture Practitioners', cause: 'Sustainable Agriculture', description: 'Teaching and practicing permaculture principles', member_count: 1230, logo: '🌿' },
  { id: '46', name: 'Eco Scientists Hub', cause: 'Research', description: 'Conducting environmental research and studies', member_count: 1890, logo: '🔭' },
  { id: '47', name: 'Green Policy Advocates', cause: 'Policy Change', description: 'Advocating for strong environmental policies', member_count: 2340, logo: '📋' },
  { id: '48', name: 'Eco Entrepreneurs', cause: 'Green Business', description: 'Building businesses that benefit the environment', member_count: 1560, logo: '🚀' },
  { id: '49', name: 'Nature Healers', cause: 'Ecosystem Restoration', description: 'Healing damaged ecosystems and habitats', member_count: 1450, logo: '🌈' },
  { id: '50', name: 'Global Green Network', cause: 'International Cooperation', description: 'Connecting environmental groups worldwide', member_count: 4560, logo: '🌐' },
];

const Community = () => {
  const navigate = useNavigate();
  const [communities, setCommunities] = useState<any[]>(MOCK_COMMUNITIES);
  const [joinedCommunities, setJoinedCommunities] = useState<Set<string>>(new Set());
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate("/auth");
      return;
    }
    const mockUser = localStorage.getItem('mockUser');
    if (mockUser) {
      const user = JSON.parse(mockUser);
      setUserId(user.id.toString());
      fetchJoinedCommunities(user.id.toString());
    }
  };



  const fetchJoinedCommunities = async (uid: string) => {
    const stored = localStorage.getItem(`joined_communities_${uid}`);
    if (stored) {
      setJoinedCommunities(new Set(JSON.parse(stored)));
    }
  };

  const handleJoinCommunity = (communityId: string) => {
    if (!userId) {
      toast.error("You must be logged in to join a community");
      return;
    }

    if (joinedCommunities.has(communityId)) {
      toast.error("You've already joined this community");
      return;
    }

    const newJoined = new Set([...joinedCommunities, communityId]);
    setJoinedCommunities(newJoined);
    localStorage.setItem(`joined_communities_${userId}`, JSON.stringify([...newJoined]));
    
    setCommunities(communities.map(c => 
      c.id === communityId ? { ...c, member_count: c.member_count + 1 } : c
    ));
    
    toast.success("Successfully joined the community!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Community
          </h1>
          <p className="text-muted-foreground">Join local communities working for environmental cleanup</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((community) => {
            const isJoined = joinedCommunities.has(community.id);
            return (
              <Card key={community.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-2 bg-gradient-to-r from-primary to-secondary" />
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{community.logo}</span>
                      <span>{community.name}</span>
                    </div>
                    <Users className="w-5 h-5 text-primary" />
                  </CardTitle>
                  <CardDescription>{community.cause}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {community.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{community.member_count}</span> members
                    </span>
                    <Button
                      onClick={() => handleJoinCommunity(community.id)}
                      disabled={isJoined}
                      variant={isJoined ? "secondary" : "default"}
                      size="sm"
                      className="gap-2"
                    >
                      {isJoined ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Joined
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          Join
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Community;