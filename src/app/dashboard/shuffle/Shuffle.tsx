'use client';

import { GhostButton, PrimaryButton } from "@/components/ui/button";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { useState } from "react";

const Groups = {
  digitalLighting: {
    label: 'Digital and Lighting',
    limit: 1,
    members: [] as string[]
  },
  budget: {
    label: 'Budget and Materials',
    limit: 2,
    members: [] as string[]
  },
  waysAndMeans: {
    label: 'Ways and Means',
    limit: 5,
    members: [] as string[]
  },
  design: {
    label: 'Design Interpretations and Documentation',
    limit: 1,
    members: [] as string[]
  }
};

const Undecided = [
  'Arkean',
  'Johan',
  'Kenneth Ryan',
  'Dhale Andrew',
  'Lancelott',
  'Jed Matthew',
  'Athan Lee',
  'Jana Rachael',
  'Andrea Ella'
];

function shuffle<T>(array: T[]) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function distributedGroups(members: string[]) {
  const shuffledMembers = shuffle(members);
  const groupKeys = Object.keys(Groups) as Array<keyof typeof Groups>;

  return groupKeys.reduce((acc, groupKey, index) => {
    const group = Groups[groupKey];
    const start = groupKeys
      .slice(0, index)
      .reduce((total, currentKey) => total + Groups[currentKey].limit, 0);

    acc[groupKey] = {
      ...group,
      members: shuffledMembers.slice(start, start + group.limit)
    };

    return acc;
  }, {} as typeof Groups);
}

export default function ShufflePageClient() {
  const shuffleLimit = 10;

  const [count, setCount] = useState(0);
  const [list] = useState(Undecided);
  const [groups, setGroups] = useState(Groups);

  const { addSnackbar } = useSnackbarContext();

  const handleShuffle = () => {
    setGroups(distributedGroups(list));
  };

  const copy = async () => {
    const parse = (group: (typeof Groups)[keyof typeof Groups]) => {
      return `${group.label}\n${group.members.map(member => `${member}\n`)}\n`;
    };

    const text = Object.values(groups).map(parse).join().replaceAll(',', '');

    try {
      await navigator.clipboard.writeText(text);

      addSnackbar({ text: 'Copied to clipbard', state: 'success' })
    } catch (error) {
      console.error('Failed to copy to clipboard');
    }
  }

  return (
    <div>
      <div>
        <PrimaryButton onClick={() => {
          if (count === shuffleLimit) return;

          handleShuffle();
          setCount((prev) => prev + 1);
        }}>Shuffle</PrimaryButton>
        <div>
          <span>{ count }</span>/<span>{ shuffleLimit }</span>
        </div>
      </div>
      <div style={{display: 'flex', gap: 'var(--unit-32px)'}}>
        {Object.values(groups).map(group => {
          return (
            <div key={group.label}>
              <h4>{group.label}</h4>
              <div style={{display: 'flex', flexDirection: 'column', gap: 'var(--unit-4px)'}}>
                {group.members.map(member => (
                  <span key={member}>{member}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div>
        <GhostButton onClick={copy}>Copy</GhostButton>
      </div>
    </div>
  );
}