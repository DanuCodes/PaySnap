import { LoadingButton } from '@mui/lab';
import { Autocomplete, Box, Button, Card, Grid, Stack, TextField, Typography } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import HttpService from '../../services/HttpService';

export default function WalletToWallet() {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const [formValues, setFormValues] = useState({
    amount: '',
    fromWalletIban: '',
    toWalletIban: '',
    description: '',
    typeId: 1,
  });

  const [fromWalletIbans, setFromWalletIbans] = useState([]);
  const [selectedWallet, setSelectedWallet] = useState(null);

  useEffect(() => {
    const user = AuthService.getCurrentUser();

    if (!user) return;

    HttpService.getWithAuth(`/wallets/users/${user.id}`)
      .then((response) => {
        console.log('Wallet API:', response);

        if (Array.isArray(response)) {
          setFromWalletIbans(response);
        } else {
          setFromWalletIbans([]);
        }
      })
      .catch((err) => {
        console.error('Wallet API Error:', err);
        setFromWalletIbans([]);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleWalletChange = (event, wallet) => {
    setSelectedWallet(wallet);

    setFormValues((prev) => ({
      ...prev,
      fromWalletIban: wallet ? wallet.iban : '',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    HttpService.postWithAuth('/wallets/transfer', formValues)
      .then(() => {
        enqueueSnackbar('Transfer completed successfully', {
          variant: 'success',
        });

        navigate('/transactions');
      })
      .catch((error) => {
        console.error(error);

        if (error.response?.data?.errors) {
          error.response.data.errors.forEach((e) => enqueueSnackbar(e.message, { variant: 'error' }));
        } else if (error.response?.data?.message) {
          enqueueSnackbar(error.response.data.message, {
            variant: 'error',
          });
        } else {
          enqueueSnackbar(error.message, {
            variant: 'error',
          });
        }
      });
  };

  return (
    <>
      <Helmet>
        <title>Wallet to Wallet | PaySnap</title>
      </Helmet>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: 'calc(100vh - 150px)',
          px: 2,
          py: 4,
        }}
      >
        <Card
          sx={{
            width: '100%',
            maxWidth: 620,
            borderRadius: 4,
            overflow: 'hidden',
            background: 'linear-gradient(180deg, rgba(30,41,59,.98) 0%, rgba(17,24,39,.98) 100%)',
            border: '1px solid rgba(255,255,255,.08)',
            boxShadow: '0 12px 30px rgba(0,0,0,.30)',
            backdropFilter: 'blur(14px)',
            color: '#F8FAFC',
            p: { xs: 3, md: 5 },
          }}
        >
          <Grid container direction="column">
            <Typography
              variant="h4"
              sx={{
                color: '#F8FAFC',
                fontWeight: 700,
                mb: 1,
              }}
            >
              Wallet Transfer
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: '#94A3B8',
                mb: 4,
              }}
            >
              Securely transfer funds between wallets.
            </Typography>

            <Stack spacing={3}>
              <TextField
                name="amount"
                label="Amount"
                value={formValues.amount}
                onChange={handleInputChange}
                required
                fullWidth
                InputLabelProps={{
                  sx: {
                    color: '#94A3B8',
                  },
                }}
                InputProps={{
                  sx: {
                    borderRadius: 3,
                    backgroundColor: '#111827',
                    color: '#F8FAFC',
                    '& fieldset': {
                      borderColor: 'rgba(255,255,255,.08)',
                    },
                    '&:hover fieldset': {
                      borderColor: '#6366F1',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#6366F1',
                    },
                  },
                }}
              />

              <Autocomplete
                disablePortal
                value={selectedWallet}
                options={fromWalletIbans}
                noOptionsText="No Wallet Found"
                getOptionLabel={(option) => option?.name || option?.iban || ''}
                isOptionEqualToValue={(option, value) => option?.iban === value?.iban}
                onChange={handleWalletChange}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Sender Wallet"
                    InputLabelProps={{
                      sx: {
                        color: '#94A3B8',
                      },
                    }}
                    InputProps={{
                      ...params.InputProps,
                      sx: {
                        borderRadius: 3,
                        backgroundColor: '#111827',
                        color: '#F8FAFC',
                        '& fieldset': {
                          borderColor: 'rgba(255,255,255,.08)',
                        },
                        '&:hover fieldset': {
                          borderColor: '#6366F1',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#6366F1',
                        },
                      },
                    }}
                  />
                )}
              />

              <TextField
                name="toWalletIban"
                label="Receiver Wallet IBAN"
                value={formValues.toWalletIban}
                onChange={handleInputChange}
                required
                fullWidth
                InputLabelProps={{
                  sx: {
                    color: '#94A3B8',
                  },
                }}
                InputProps={{
                  sx: {
                    borderRadius: 3,
                    backgroundColor: '#111827',
                    color: '#F8FAFC',
                    '& fieldset': {
                      borderColor: 'rgba(255,255,255,.08)',
                    },
                    '&:hover fieldset': {
                      borderColor: '#6366F1',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#6366F1',
                    },
                  },
                }}
              />

              <TextField
                name="description"
                label="Description"
                value={formValues.description}
                onChange={handleInputChange}
                multiline
                minRows={3}
                fullWidth
                InputLabelProps={{
                  sx: {
                    color: '#94A3B8',
                  },
                }}
                InputProps={{
                  sx: {
                    borderRadius: 3,
                    backgroundColor: '#111827',
                    color: '#F8FAFC',
                    '& fieldset': {
                      borderColor: 'rgba(255,255,255,.08)',
                    },
                    '&:hover fieldset': {
                      borderColor: '#6366F1',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#6366F1',
                    },
                  },
                }}
              />
            </Stack>

            <Stack direction="row" justifyContent="flex-end" spacing={2} sx={{ mt: 5 }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/wallets')}
                sx={{
                  px: 4,
                  py: 1.2,
                  borderRadius: 3,
                  borderColor: 'rgba(255,255,255,.15)',
                  color: '#F8FAFC',
                  textTransform: 'none',
                  fontWeight: 600,
                  transition: '0.25s ease',
                  '&:hover': {
                    borderColor: '#6366F1',
                    backgroundColor: 'rgba(99,102,241,.08)',
                  },
                }}
              >
                Cancel
              </Button>

              <LoadingButton
                variant="contained"
                onClick={handleSubmit}
                sx={{
                  px: 5,
                  py: 1.2,
                  borderRadius: 3,
                  textTransform: 'none',
                  fontWeight: 700,
                  color: '#fff',
                  background: 'linear-gradient(90deg,#6366F1 0%,#8B5CF6 100%)',
                  boxShadow: '0 12px 30px rgba(0,0,0,.30)',
                  transition: '0.25s ease',
                  '&:hover': {
                    background: 'linear-gradient(90deg,#4F46E5 0%,#7C3AED 100%)',
                    boxShadow: '0 16px 36px rgba(0,0,0,.38)',
                  },
                }}
              >
                Transfer
              </LoadingButton>
            </Stack>
          </Grid>
        </Card>
      </Box>
    </>
  );
}
