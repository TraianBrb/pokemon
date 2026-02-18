import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

export default function PokemonDetail() {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ['pokemon', id],
    queryFn: async () => {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      if (!res.ok) throw new Error('Failed to fetch pokemon');
      return res.json();
    },
    enabled: !!id,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '600px', 
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      borderRadius: '10px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ 
        textAlign: 'center', 
        color: '#2c3e50', 
        marginBottom: '20px',
        textTransform: 'capitalize',
        fontSize: '2rem'
      }}>
        {data.name} <span style={{ color: '#7f8c8d', fontSize: '1.2rem' }}>#{data.id}</span>
      </h2>
      
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        {data.sprites?.front_default && (
          <img 
            src={data.sprites.front_default} 
            alt={data.name} 
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              backgroundColor: '#fff',
              padding: '10px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          />
        )}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          backgroundColor: '#fff',
          padding: '15px',
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#3498db' }}>Height</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>{data.height / 10} m</p>
        </div>
        
        <div style={{
          backgroundColor: '#fff',
          padding: '15px',
          borderRadius: '8px',
          textAlign: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#e74c3c' }}>Weight</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>{data.weight / 10} kg</p>
        </div>
      </div>

      <div style={{
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ 
          margin: '0 0 15px 0', 
          color: '#2c3e50',
          textAlign: 'center'
        }}>
          Abilities
        </h3>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '10px',
          justifyContent: 'center'
        }}>
          {data.abilities.map((a) => (
            <span 
              key={a.ability.name}
              style={{
                backgroundColor: '#3498db',
                color: 'white',
                padding: '8px 12px',
                borderRadius: '20px',
                textTransform: 'capitalize',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              {a.ability.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
