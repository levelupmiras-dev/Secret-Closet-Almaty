"use client";

import { useState, useEffect } from "react";
import { InviteScreen } from "@/components/invite-screen";
import { HeroSection } from "@/components/hero-section";
import { CatalogSection } from "@/components/catalog-section";
import { DressDetail } from "@/components/dress-detail";
import { AnonymityBanner } from "@/components/anonymity-banner";
import { ResidentModal } from "@/components/resident-modal";
import { ProfileSection } from "@/components/profile-section";
import { BookingDetail } from "@/components/booking-detail";
import { OwnerPanel } from "@/components/owner-panel";
import { CheckoutScreen } from "@/components/checkout-screen";
import { VerificationModal, type VerificationData } from "@/components/verification-modal";
import { RegistrationModal, type RegistrationData } from "@/components/registration-modal";
import type { Dress } from "@/lib/dresses";
import type { Booking } from "@/lib/bookings";

type View = "invite" | "home" | "catalog" | "dress" | "checkout" | "profile" | "booking" | "owner";

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("invite");
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [selectedDates, setSelectedDates] = useState<{ start: Date; end: Date } | null>(null);
  const [showAnonymityBanner, setShowAnonymityBanner] = useState(false);
  const [showResidentModal, setShowResidentModal] = useState(false);
  const [hasSeenAnonymity, setHasSeenAnonymity] = useState(false);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isApplicationPending, setIsApplicationPending] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);

  const handleCatalogClick = () => {
    setCurrentView("catalog");
    if (!hasSeenAnonymity) {
      setTimeout(() => {
        setShowAnonymityBanner(true);
        setHasSeenAnonymity(true);
      }, 500);
    }
  };

  const handleJoinClub = () => {
    setShowRegistration(true);
  };

  const handleRegistrationSubmit = (data: RegistrationData) => {
    // In production, this would send to backend API
    // For now, we set the application as pending
    setIsApplicationPending(true);
    setShowRegistration(false);
  };

  const handleBrowseCatalogGuest = () => {
    setIsGuestMode(true);
    setCurrentView("catalog");
  };

  const handleHomeClick = () => {
    setCurrentView("home");
  };

  const handleDressSelect = (dress: Dress) => {
    setSelectedDress(dress);
    setCurrentView("dress");
  };

  const handleBackToCatalog = () => {
    setCurrentView("catalog");
    setSelectedDress(null);
  };

  const handleBackToHome = () => {
    setCurrentView("home");
  };

  const handleProfileClick = () => {
    setCurrentView("profile");
  };

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setCurrentView("booking");
  };

  const handleBackToProfile = () => {
    setCurrentView("profile");
    setSelectedBooking(null);
  };

  const handleOwnerClick = () => {
    setCurrentView("owner");
  };

  const handleCheckout = (startDate: Date, endDate: Date) => {
    setSelectedDates({ start: startDate, end: endDate });
    setCurrentView("checkout");
  };

  const handleBackToDress = () => {
    setCurrentView("dress");
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showAnonymityBanner || showResidentModal || showVerification || showRegistration) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showAnonymityBanner, showResidentModal, showVerification, showRegistration]);

  const handleAccessGranted = () => {
    setIsGuestMode(false);
    setCurrentView("home");
  };

  const handleGuestBrowse = () => {
    setIsGuestMode(true);
    setCurrentView("catalog");
    if (!hasSeenAnonymity) {
      setTimeout(() => {
        setShowAnonymityBanner(true);
        setHasSeenAnonymity(true);
      }, 500);
    }
  };

  const handleApplicationBrowse = () => {
    setIsGuestMode(true);
    setIsApplicationPending(true);
    setCurrentView("catalog");
  };

  const handleBackToInvite = () => {
    setCurrentView("invite");
  };

  return (
    <main className="min-h-screen max-w-md mx-auto bg-background relative">
      {/* Views */}
      {currentView === "invite" && (
        <InviteScreen 
          onAccessGranted={handleAccessGranted} 
        />
      )}

      {currentView === "home" && (
        <HeroSection
          onCatalogClick={handleCatalogClick}
          onProfileClick={handleProfileClick}
          onOwnerClick={handleOwnerClick}
          onJoinClub={handleJoinClub}
          onBrowseCatalog={handleBrowseCatalogGuest}
        />
      )}

      {currentView === "profile" && (
        <ProfileSection
          onBack={handleBackToHome}
          onViewBooking={handleViewBooking}
          isLoggedIn={isLoggedIn}
          onLogin={() => setIsLoggedIn(true)}
        />
      )}

      {currentView === "booking" && selectedBooking && (
        <BookingDetail
          booking={selectedBooking}
          onBack={handleBackToProfile}
        />
      )}

      {currentView === "owner" && (
        <OwnerPanel onBack={handleBackToHome} />
      )}

      {currentView === "catalog" && (
        <CatalogSection
          onBack={handleBackToHome}
          onHome={handleHomeClick}
          onDressSelect={handleDressSelect}
          onShowAnonymity={() => setShowAnonymityBanner(true)}
          isGuestMode={isGuestMode}
          isLoggedIn={isLoggedIn}
          isApplicationPending={isApplicationPending}
          onRegisterClick={handleJoinClub}
        />
      )}

      {currentView === "dress" && selectedDress && (
        <DressDetail
          dress={selectedDress}
          onBack={handleBackToCatalog}
          isGuestMode={isGuestMode}
          isLoggedIn={isLoggedIn}
          onRegisterClick={handleJoinClub}
          onLoginClick={handleProfileClick}
          onCheckout={handleCheckout}
        />
      )}

      {currentView === "checkout" && selectedDress && selectedDates && (
        <CheckoutScreen
          dress={selectedDress}
          startDate={selectedDates.start}
          endDate={selectedDates.end}
          onBack={handleBackToDress}
          onConfirm={() => {
            setShowVerification(true);
          }}
        />
      )}

      {/* Modals */}
      {showAnonymityBanner && (
        <AnonymityBanner onClose={() => setShowAnonymityBanner(false)} />
      )}

      {showResidentModal && (
        <ResidentModal onClose={() => setShowResidentModal(false)} />
      )}

      <RegistrationModal
        isOpen={showRegistration}
        onClose={() => setShowRegistration(false)}
        onSubmit={handleRegistrationSubmit}
      />

      {selectedDress && (
        <VerificationModal
          isOpen={showVerification}
          onClose={() => setShowVerification(false)}
          onSubmit={(data: VerificationData) => {
            const endDate = selectedDates ? selectedDates.end : null;
            const phone = "77001234567";
            let message = `Здравствуйте! Хочу забронировать:\n\n`;
            message += `${selectedDress.brand} - ${selectedDress.name}\n`;
            message += `Размер: ${selectedDress.size}\n`;
            if (selectedDates && endDate) {
              message += `Даты: ${selectedDates.start.toLocaleDateString("ru-RU", { day: "numeric", month: "long" })} - ${endDate.toLocaleDateString("ru-RU", { day: "numeric", month: "long" })}\n\n`;
            }
            message += `Аренда: ${new Intl.NumberFormat("ru-RU").format(selectedDress.price)} ₸\n`;
            message += `Залог: ${new Intl.NumberFormat("ru-RU").format(selectedDress.deposit)} ₸\n\n`;
            message += `ИИН: ${data.iin}\n`;
            message += `Телефон: ${data.phone}\n`;
            message += `Фото документа прикреплено.`;
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, "_blank");
            setShowVerification(false);
          }}
          totalAmount={selectedDress.price}
          depositAmount={selectedDress.deposit}
        />
      )}
    </main>
  );
}
