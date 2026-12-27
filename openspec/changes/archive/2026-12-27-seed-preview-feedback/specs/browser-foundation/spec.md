## ADDED Requirements

### Requirement: Show setup only after a seed edit
The landing-page seed form SHALL disable Show while the input matches the currently displayed seed. Any manual edit SHALL enable Show so validation remains available for malformed values. A successful submission SHALL update the setup and normalize the input to the displayed seed, disabling Show again.

#### Scenario: Start with the displayed seed
- **GIVEN** the seed input matches the currently displayed setup
- **WHEN** the landing page is ready
- **THEN** Show is disabled

#### Scenario: Edit the seed
- **GIVEN** Show is disabled because the input matches the displayed seed
- **WHEN** the visitor edits the input
- **THEN** Show becomes enabled

#### Scenario: Apply a different valid seed
- **GIVEN** the visitor changes the input to a valid seed
- **WHEN** they activate Show
- **THEN** the setup preview updates and the normalized input matches the displayed seed, disabling Show again

#### Scenario: Submit invalid input
- **GIVEN** a visitor enters a value outside the accepted decimal uint32 range
- **WHEN** they activate Show
- **THEN** the existing validation error appears and the shown setup remains unchanged
