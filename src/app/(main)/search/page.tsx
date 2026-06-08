'use client';

import { useState } from 'react';
import { PageTitle } from '@/components/shared/page-title';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search as SearchIcon, SlidersHorizontal, PlayCircle } from 'lucide-react';
import Link from 'next/link';

// Mock data for activities - replace with actual data fetching
const mockActivities = [
  { id: 's1', title: 'Greetings and Introductions', level: 'Primero Básico', methodology: 'Montessori' },
  { id: 's2', title: 'Colors and Shapes', level: 'Primero Básico', methodology: 'Gamificación' },
  { id: 's3', title: 'Numbers and Counting', level: 'Segundo Básico', methodology: 'Waldorf' },
  { id: 's4', title: 'The Alphabet and Phonics', level: 'Tercero Básico', methodology: 'Montessori' },
  { id: 's5', title: 'Parts of the Body and Senses', level: 'Primero Básico', methodology: 'Montessori' },
];

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [methodologyFilter, setMethodologyFilter] = useState('all');

  const filteredActivities = mockActivities.filter(activity => {
    const matchesSearchTerm = activity.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'all' || activity.level === levelFilter;
    const matchesMethodology = methodologyFilter === 'all' || activity.methodology === methodologyFilter;
    return matchesSearchTerm && matchesLevel && matchesMethodology;
  });

  return (
    <div className="space-y-8">
      <PageTitle>Búsqueda</PageTitle>
      
      <div className="relative">
        <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input 
          type="search"
          placeholder="Encuentra tu contenido favorito"
          className="pl-10 pr-12 rounded-full bg-secondary focus:ring-primary text-foreground placeholder:text-muted-foreground"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button variant="ghost" size="icon" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full hover:bg-primary/10">
          <SlidersHorizontal className="h-5 w-5 text-primary" />
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-full sm:w-auto flex-grow rounded-full bg-secondary text-foreground focus:ring-primary">
            <SelectValue placeholder="Nivel" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los Niveles</SelectItem>
            <SelectItem value="Primero Básico">Primero Básico</SelectItem>
            <SelectItem value="Segundo Básico">Segundo Básico</SelectItem>
            <SelectItem value="Tercero Básico">Tercero Básico</SelectItem>
            {/* Add more levels as needed */}
          </SelectContent>
        </Select>
        <Select value={methodologyFilter} onValueChange={setMethodologyFilter}>
          <SelectTrigger className="w-full sm:w-auto flex-grow rounded-full bg-secondary text-foreground focus:ring-primary">
            <SelectValue placeholder="Metodología" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las Metodologías</SelectItem>
            <SelectItem value="Montessori">Montessori</SelectItem>
            <SelectItem value="Waldorf">Waldorf</SelectItem>
            <SelectItem value="Gamificación">Gamificación</SelectItem>
            {/* Add more methodologies as needed */}
          </SelectContent>
        </Select>
      </div>

      {filteredActivities.length > 0 ? (
        <div className="space-y-3">
          {filteredActivities.map(activity => (
            <Button 
              key={activity.id} 
              variant="secondary" 
              className="w-full justify-start h-auto py-4 px-4 rounded-xl text-left shadow-sm hover:shadow-md transition-shadow"
              asChild
            >
              <Link href={`/activity/${activity.id}`} className="flex items-center gap-3">
                <PlayCircle className="h-6 w-6 text-secondary-foreground/80" />
                <div>
                  <p className="font-semibold text-secondary-foreground">{activity.title}</p>
                  {/* Optional: display level and methodology if desired 
                  <p className="text-xs text-muted-foreground">{activity.level} - {activity.methodology}</p>
                  */}
                </div>
              </Link>
            </Button>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-8">
          No se encontraron actividades con esos filtros.
        </p>
      )}
    </div>
  );
}
