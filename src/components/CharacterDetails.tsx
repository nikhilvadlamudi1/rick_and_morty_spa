import { useQuery } from '@tanstack/react-query';
import { useParams, Link } from '@tanstack/react-router';
import { fetchCharacter } from '../services/api';

export function CharacterDetails() {
  const { characterId } = useParams({ strict: false }) as { characterId: string };
  const id = Number(characterId);

  const { data: character, isLoading, error } = useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacter(id),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!character) {
    return <div>Character not found</div>;
  }

  return (
    <div>
      <Link to="/" search={{ page: 1 }} style={{ display: 'inline-block', marginBottom: '20px', color: 'blue' }}>
        ← Back to Characters
      </Link>
      <div style={{ display: 'flex', gap: '20px' }}>
        <img
          src={character.image}
          alt={character.name}
          style={{ width: '300px', height: '300px', borderRadius: '8px' }}
        />
        <div>
          <h1>{character.name}</h1>
          <div style={{ marginTop: '20px' }}>
            <p><strong>Status:</strong> {character.status}</p>
            <p><strong>Species:</strong> {character.species}</p>
            <p><strong>Type:</strong> {character.type || 'N/A'}</p>
            <p><strong>Gender:</strong> {character.gender}</p>
            <p><strong>Origin:</strong> {character.origin.name}</p>
            <p><strong>Location:</strong> {character.location.name}</p>
            <p><strong>Episodes:</strong> {character.episode.length}</p>
            <p><strong>Created:</strong> {new Date(character.created).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

