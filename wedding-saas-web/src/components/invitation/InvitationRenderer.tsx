'use client';

import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { WEDDING_FONT_OPTIONS } from '@/lib/musicLibrary';
import { TEMPLATE_BY_CODE } from '@/lib/templateCatalog100';
import { RsvpItem, WeddingData } from '@/lib/types';
import { AudioPlayer, AudioPlayerHandle } from './AudioPlayer';
import { DynamicWeddingTemplate } from './DynamicWeddingTemplate';
import { GalleryConfigProvider } from './GalleryLightbox';
import { ScrollExperience } from './ScrollExperience';
import { WatermarkBanner } from './WatermarkBanner';
import { WaxSealRedTemplate } from './templates/WaxSealRedTemplate';
import { SongHyCurtainTemplate } from './templates/SongHyCurtainTemplate';
import { TraditionalHeritageTemplate } from './templates/TraditionalHeritageTemplate';
import { KoreanMinimalistTemplate } from './templates/KoreanMinimalistTemplate';
import { GreeneryWatercolorTemplate } from './templates/GreeneryWatercolorTemplate';
import { BoardingPassTemplate } from './templates/BoardingPassTemplate';
import { VintageCinemaTemplate } from './templates/VintageCinemaTemplate';
import { ItGitMergeTemplate } from './templates/ItGitMergeTemplate';
import { HappyPrescriptionTemplate } from './templates/HappyPrescriptionTemplate';
import { LifetimeTaskTemplate } from './templates/LifetimeTaskTemplate';
import { JadeSongHyTemplate } from './templates/JadeSongHyTemplate';
import { VietnamNewspaperTemplate } from './templates/VietnamNewspaperTemplate';
import { ConcertFestivalTemplate } from './templates/ConcertFestivalTemplate';
import { SpotifyPlaylistTemplate } from './templates/SpotifyPlaylistTemplate';
import { LovePassportTemplate } from './templates/LovePassportTemplate';
import { SocialFeedTemplate } from './templates/SocialFeedTemplate';
import { NhatBinhRoyalTemplate } from './templates/NhatBinhRoyalTemplate';
import { CrimsonEnvelopeTemplate } from './templates/CrimsonEnvelopeTemplate';
import { MochaBrownTemplate } from './templates/MochaBrownTemplate';
import { OceanBlueTemplate } from './templates/OceanBlueTemplate';
import { GoldenMarbleTemplate } from './templates/GoldenMarbleTemplate';
import { BlushPinkRomanceTemplate } from './templates/BlushPinkRomanceTemplate';
import { BilingualLuxuryTemplate } from './templates/BilingualLuxuryTemplate';
import { ForestWildlife3DTemplate } from './templates/ForestWildlife3DTemplate';
import { ChristmasSanta3DTemplate } from './templates/ChristmasSanta3DTemplate';
import { RoyalWedding3DTemplate } from './templates/RoyalWedding3DTemplate';

interface Props {
  templateCode: string;
  data: WeddingData;
  guestName?: string;
  slug?: string;
  wishes?: RsvpItem[];
  showWatermark?: boolean;
  previewMode?: boolean;
}

export function InvitationRenderer({
  templateCode,
  data,
  guestName,
  slug,
  wishes = [],
  showWatermark = false,
  previewMode = false,
}: Props) {
  const audioRef = useRef<AudioPlayerHandle>(null);

  const handleReveal = () => {
    audioRef.current?.play();
  };

  const renderTemplate = () => {
    const commonProps = {
      data,
      guestName,
      slug,
      wishes,
      onReveal: handleReveal,
      previewMode,
    };

    switch (templateCode) {
      case 'forest-wildlife-3d':
        return <ForestWildlife3DTemplate {...commonProps} />;
      case 'christmas-santa-3d':
        return <ChristmasSanta3DTemplate {...commonProps} />;
      case 'royal-wedding-3d':
        return <RoyalWedding3DTemplate {...commonProps} />;
      case 'wax-seal-red':
        return <WaxSealRedTemplate {...commonProps} />;
      case 'crimson-envelope-luxury':
        return <CrimsonEnvelopeTemplate {...commonProps} />;
      case 'song-hy-curtain':
        return <SongHyCurtainTemplate {...commonProps} />;
      case 'traditional-heritage':
        return <TraditionalHeritageTemplate {...commonProps} />;
      case 'jade-song-hy':
        return <JadeSongHyTemplate {...commonProps} />;
      case 'nhat-binh-royal':
        return <NhatBinhRoyalTemplate {...commonProps} />;
      case 'golden-marble-luxury':
        return <GoldenMarbleTemplate {...commonProps} />;
      case 'korean-minimalist':
        return <KoreanMinimalistTemplate {...commonProps} />;
      case 'mocha-brown-editorial':
        return <MochaBrownTemplate {...commonProps} />;
      case 'ocean-blue-elegance':
        return <OceanBlueTemplate {...commonProps} />;
      case 'blush-pink-romance':
        return <BlushPinkRomanceTemplate {...commonProps} />;
      case 'bilingual-vi-en':
        return <BilingualLuxuryTemplate {...commonProps} />;
      case 'greenery-watercolor':
        return <GreeneryWatercolorTemplate {...commonProps} />;
      case 'boarding-pass':
        return <BoardingPassTemplate {...commonProps} />;
      case 'love-passport':
        return <LovePassportTemplate {...commonProps} />;
      case 'concert-festival':
        return <ConcertFestivalTemplate {...commonProps} />;
      case 'spotify-playlist':
        return <SpotifyPlaylistTemplate {...commonProps} />;
      case 'social-feed':
        return <SocialFeedTemplate {...commonProps} />;
      case 'vintage-cinema':
        return <VintageCinemaTemplate {...commonProps} />;
      case 'it-git-merge':
        return <ItGitMergeTemplate {...commonProps} />;
      case 'happy-prescription':
        return <HappyPrescriptionTemplate {...commonProps} />;
      case 'lifetime-task':
        return <LifetimeTaskTemplate {...commonProps} />;
      case 'vietnam-newspaper':
        return <VietnamNewspaperTemplate {...commonProps} />;
      default: {
        const dynamicPreset = TEMPLATE_BY_CODE[templateCode]?.theme;
        if (dynamicPreset) {
          return <DynamicWeddingTemplate {...commonProps} theme={dynamicPreset} />;
        }
        return <WaxSealRedTemplate {...commonProps} />;
      }
    }
  };

  const selectedFont = WEDDING_FONT_OPTIONS.find((f) => f.id === data.settings.fontFamily);
  const fontStyle = selectedFont
    ? ({ '--wedding-heading-font': selectedFont.cssVar } as CSSProperties)
    : undefined;

  return (
    <div className="relative" style={fontStyle}>
      {showWatermark && <WatermarkBanner />}
      <GalleryConfigProvider
        value={{
          albumMode: data.settings.albumMode,
          templateCode,
          accentColor: data.settings.primaryColor,
        }}
      >
        <ScrollExperience
          accentColor={data.settings.primaryColor}
          templateCode={templateCode}
          effectType={data.settings.effectType}
          previewMode={previewMode}
        >
          {renderTemplate()}
        </ScrollExperience>
      </GalleryConfigProvider>
      {!previewMode && (
        <AudioPlayer
          ref={audioRef}
          musicUrl={data.media.musicUrl}
          accentColor={data.settings.primaryColor}
        />
      )}
    </div>
  );
}
